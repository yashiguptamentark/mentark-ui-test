/**
 * B.PHARM YEAR 2 ANALYTICS ENGINE
 * 
 * Computes Year 2 capability testing & exposure analytics for B.Pharm students.
 * All logic is deterministic - no AI, no inference, no interpretation.
 * 
 * Output: 8 Insight Cards + Career Clusters + Micro-Stimulations
 * 
 * Year 2 Psychology: "Capability Testing & Exposure"
 * Focus: Signal detection, exploration, non-urgent awareness
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

// Year 2 signals interface - using Record for flexibility with 150+ signals
export interface BPharmY2Signals {
  [key: string]: number | undefined;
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

export interface MicroStimulation {
  stimulation_id: 'pharma_industry_exploration' | 'clinical_research_exploration' | 'regulatory_compliance_exploration' | 'commercial_business_exploration' | 'academic_teaching_exploration' | 'flexible_hybrid_exploration';
  stimulation_name: string;
  score: number;
  selected: boolean;
  card1: string; // What exploring this usually feels like
  card2: string; // What students often realize about themselves
}

export interface BPharmY2Analytics {
  insight_cards: InsightCard[];
  career_clusters: CareerClusterFit[];
  top_clusters: string[]; // Top 3 cluster IDs
  stimulations: MicroStimulation[];
  selected_stimulations: MicroStimulation[]; // Max 3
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

function getSignalValue(signals: BPharmY2Signals, key: string): number {
  return signals[key] || 0;
}

// =====================================================
// INSIGHT CARD COMPUTATIONS
// =====================================================

/**
 * Insight Card 1: Your Subject Affinity Pattern (Domain A - Subject & Concept Attraction)
 */
function computeSubjectAffinity(signals: BPharmY2Signals): InsightCard {
  // Higher affinity = strong interest in multiple subjects, conceptual depth, clinical/industry interest
  const subjectScore = (
    (getSignalValue(signals, 'bpharm_y2_subject_affinity_pharmacology') +
     getSignalValue(signals, 'bpharm_y2_subject_affinity_pharmaceutics') +
     getSignalValue(signals, 'bpharm_y2_subject_affinity_chemistry') +
     getSignalValue(signals, 'bpharm_y2_subject_affinity_pharmacognosy')) / 4 * 0.3 +
    getSignalValue(signals, 'bpharm_y2_conceptual_priority_high') * 0.2 +
    getSignalValue(signals, 'bpharm_y2_clinical_application_interest') * 0.15 +
    getSignalValue(signals, 'bpharm_y2_industry_formulation_signal') * 0.15 +
    getSignalValue(signals, 'bpharm_y2_theory_tolerance_high') * 0.1 +
    (1 - getSignalValue(signals, 'bpharm_y2_pharmacology_low_fit') -
     getSignalValue(signals, 'bpharm_y2_pharmaceutics_low_engagement') -
     getSignalValue(signals, 'bpharm_y2_chemistry_aversion')) / 3 * 0.1
  );
  
  const band = scoreToBand(subjectScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Some subjects naturally hold your attention more than others — this often shapes future comfort zones.';
  } else if (band === 'moderate') {
    description = 'You have varying levels of interest across subjects, with some areas standing out.';
  } else {
    description = 'Your subject interests are still forming, which is normal at this stage.';
  }
  
  return {
    card_id: 'subject_affinity',
    score: subjectScore,
    band,
    description,
  };
}

/**
 * Insight Card 2: Your Lab & Practical Comfort (Domain B - Lab, Practical & Hands-On Comfort)
 */
function computeLabPracticalComfort(signals: BPharmY2Signals): InsightCard {
  // Higher comfort = high lab orientation, resilience, practical engagement
  const labScore = (
    getSignalValue(signals, 'bpharm_y2_lab_orientation_high') * 0.3 +
    getSignalValue(signals, 'bpharm_y2_lab_orientation_medium') * 0.15 +
    getSignalValue(signals, 'bpharm_y2_resilience_signal_high') * 0.2 +
    (getSignalValue(signals, 'bpharm_y2_industry_formulation_fit') +
     getSignalValue(signals, 'bpharm_y2_qa_qc_fit') +
     getSignalValue(signals, 'bpharm_y2_clinical_research_fit')) / 3 * 0.2 +
    getSignalValue(signals, 'bpharm_y2_qa_qc_fit_high') * 0.1 +
    (1 - getSignalValue(signals, 'bpharm_y2_lab_aversion') -
     getSignalValue(signals, 'bpharm_y2_practical_disengagement')) / 2 * 0.05
  );
  
  const band = scoreToBand(labScore);
  
  let description = '';
  if (band === 'high') {
    description = 'How you feel in labs often predicts where you\'ll feel confident later.';
  } else if (band === 'moderate') {
    description = 'You have moderate comfort with lab work, with some areas more engaging than others.';
  } else {
    description = 'Lab work may feel challenging or less engaging, which can guide your path exploration.';
  }
  
  return {
    card_id: 'lab_practical_comfort',
    score: labScore,
    band,
    description,
  };
}

/**
 * Insight Card 3: Your Thinking & Learning Style (Domain C - Thinking & Learning Style)
 */
function computeThinkingLearningStyle(signals: BPharmY2Signals): InsightCard {
  // Higher style = conceptual thinking, theory tolerance, teaching ability, exam fit
  const thinkingScore = (
    getSignalValue(signals, 'bpharm_y2_conceptual_priority_high') * 0.2 +
    getSignalValue(signals, 'bpharm_y2_theory_tolerance_high') * 0.2 +
    getSignalValue(signals, 'bpharm_y2_teaching_signal_high') * 0.15 +
    (getSignalValue(signals, 'bpharm_y2_conceptual_exam_fit') +
     getSignalValue(signals, 'bpharm_y2_applied_exam_fit')) / 2 * 0.2 +
    getSignalValue(signals, 'bpharm_y2_balanced_exam_fit') * 0.15 +
    getSignalValue(signals, 'bpharm_y2_analytical_depth_interest') * 0.1
  );
  
  const band = scoreToBand(thinkingScore);
  
  let description = '';
  if (band === 'high') {
    description = 'You\'re discovering how your mind prefers to work — not how "good" it is.';
  } else if (band === 'moderate') {
    description = 'Your thinking and learning style is developing, with strengths in some areas.';
  } else {
    description = 'Your learning preferences are still forming, which is part of the exploration process.';
  }
  
  return {
    card_id: 'thinking_learning_style',
    score: thinkingScore,
    band,
    description,
  };
}

/**
 * Insight Card 4: Your Interests & Expression Style (Domain D - Interests, Hobbies & Identity)
 */
function computeInterestsExpression(signals: BPharmY2Signals): InsightCard {
  // Higher expression = multiple expression outlets, strong identity, clear orientation
  const expressionScore = (
    (getSignalValue(signals, 'bpharm_y2_expression_writing') +
     getSignalValue(signals, 'bpharm_y2_expression_speaking') +
     getSignalValue(signals, 'bpharm_y2_expression_teaching') +
     getSignalValue(signals, 'bpharm_y2_expression_leadership')) / 4 * 0.3 +
    getSignalValue(signals, 'bpharm_y2_professional_identity_strong') * 0.2 +
    (getSignalValue(signals, 'bpharm_y2_orientation_type_people') +
     getSignalValue(signals, 'bpharm_y2_orientation_type_systems') +
     getSignalValue(signals, 'bpharm_y2_orientation_type_concepts')) / 3 * 0.25 +
    getSignalValue(signals, 'bpharm_y2_degree_alignment_high') * 0.15 +
    (1 - getSignalValue(signals, 'bpharm_y2_expression_low')) * 0.1
  );
  
  const band = scoreToBand(expressionScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Your hobbies often hint at how you want to engage with the world.';
  } else if (band === 'moderate') {
    description = 'You have some interests and expression outlets, with room to explore more.';
  } else {
    description = 'Your interests and expression style are still developing — exploration helps.';
  }
  
  return {
    card_id: 'interests_expression',
    score: expressionScore,
    band,
    description,
  };
}

/**
 * Insight Card 5: Your Skill Curiosity Map (Domain E - Parallel Skill Curiosity)
 */
function computeSkillCuriosity(signals: BPharmY2Signals): InsightCard {
  // Higher curiosity = multiple skill interests, awareness of transferable skills
  const skillScore = (
    (getSignalValue(signals, 'bpharm_y2_skill_interest_regulatory_writing') +
     getSignalValue(signals, 'bpharm_y2_skill_interest_data') +
     getSignalValue(signals, 'bpharm_y2_skill_interest_communication') +
     getSignalValue(signals, 'bpharm_y2_skill_interest_research_writing') +
     getSignalValue(signals, 'bpharm_y2_skill_interest_business')) / 5 * 0.7 +
    (getSignalValue(signals, 'bpharm_y2_expression_writing') +
     getSignalValue(signals, 'bpharm_y2_expression_speaking')) / 2 * 0.3
  );
  
  const band = scoreToBand(skillScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Year-2 is a good time to explore skills without pressure — curiosity matters more than competence.';
  } else if (band === 'moderate') {
    description = 'You have some curiosity about skills, with room to explore what interests you.';
  } else {
    description = 'Your skill interests are still forming — awareness itself is a good start.';
  }
  
  return {
    card_id: 'skill_curiosity',
    score: skillScore,
    band,
    description,
  };
}

/**
 * Insight Card 6: Your Career Awareness Pattern (Domain F - Industry & Role Awareness)
 */
function computeCareerAwareness(signals: BPharmY2Signals): InsightCard {
  // Higher awareness = multiple career curiosities, medical communication comfort, PG direction clarity
  const awarenessScore = (
    (getSignalValue(signals, 'bpharm_y2_career_curiosity_manufacturing') +
     getSignalValue(signals, 'bpharm_y2_career_curiosity_qa_qc') +
     getSignalValue(signals, 'bpharm_y2_career_curiosity_clinical') +
     getSignalValue(signals, 'bpharm_y2_career_curiosity_regulatory') +
     getSignalValue(signals, 'bpharm_y2_career_curiosity_commercial') +
     getSignalValue(signals, 'bpharm_y2_career_curiosity_academic')) / 6 * 0.4 +
    getSignalValue(signals, 'bpharm_y2_medical_comm_signal_high') * 0.2 +
    (getSignalValue(signals, 'bpharm_y2_pg_direction_mpharm') +
     getSignalValue(signals, 'bpharm_y2_pg_direction_mba') +
     getSignalValue(signals, 'bpharm_y2_pg_direction_clinical') +
     getSignalValue(signals, 'bpharm_y2_pg_direction_govt')) / 4 * 0.3 +
    (1 - getSignalValue(signals, 'bpharm_y2_pg_direction_unsure')) * 0.1
  );
  
  const band = scoreToBand(awarenessScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Interest today doesn\'t mean commitment — it means awareness.';
  } else if (band === 'moderate') {
    description = 'You have some awareness of career areas, with room to explore further.';
  } else {
    description = 'Your career awareness is developing — exploration helps build clarity.';
  }
  
  return {
    card_id: 'career_awareness',
    score: awarenessScore,
    band,
    description,
  };
}

/**
 * Insight Card 7: Your Financial Psychology (Light) (Domain G - Financial Psychology)
 */
function computeFinancialPsychology(signals: BPharmY2Signals): InsightCard {
  // Higher psychology = balanced urgency, good support, moderate risk tolerance
  const financialScore = (
    getSignalValue(signals, 'bpharm_y2_financial_urgency_medium') * 0.25 +
    getSignalValue(signals, 'bpharm_y2_financial_support_high') * 0.25 +
    getSignalValue(signals, 'bpharm_y2_risk_appetite_medium') * 0.2 +
    (getSignalValue(signals, 'bpharm_y2_lifestyle_bias_stability') +
     getSignalValue(signals, 'bpharm_y2_lifestyle_bias_flexibility')) / 2 * 0.2 +
    (1 - getSignalValue(signals, 'bpharm_y2_financial_urgency_high') -
     getSignalValue(signals, 'bpharm_y2_financial_support_low')) / 2 * 0.1
  );
  
  const band = scoreToBand(financialScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Financial thinking is starting — not yet decisive.';
  } else if (band === 'moderate') {
    description = 'You have some awareness of financial considerations, which is developing.';
  } else {
    description = 'Financial thinking is in early stages, which is normal at this phase.';
  }
  
  return {
    card_id: 'financial_psychology',
    score: financialScore,
    band,
    description,
  };
}

/**
 * Insight Card 8: Your Exploration Readiness (Domain H - Long-Term Path Clarity)
 */
function computeExplorationReadiness(signals: BPharmY2Signals): InsightCard {
  // Higher readiness = exploratory clarity, high exploration readiness, positive future state
  const explorationScore = (
    getSignalValue(signals, 'bpharm_y2_clarity_band_exploratory') * 0.3 +
    getSignalValue(signals, 'bpharm_y2_readiness_for_exploration_high') * 0.25 +
    getSignalValue(signals, 'bpharm_y2_future_emotional_state_curious') * 0.2 +
    getSignalValue(signals, 'bpharm_y2_adaptability_high') * 0.15 +
    (1 - getSignalValue(signals, 'bpharm_y2_clarity_band_low') -
     getSignalValue(signals, 'bpharm_y2_readiness_for_exploration_very_low') -
     getSignalValue(signals, 'bpharm_y2_future_emotional_state_stressed')) / 3 * 0.1
  );
  
  const band = scoreToBand(explorationScore);
  
  let description = '';
  if (band === 'high') {
    description = 'Not knowing yet is normal at this stage.';
  } else if (band === 'moderate') {
    description = 'You\'re in an exploratory phase, which is appropriate for Year 2.';
  } else {
    description = 'Exploration takes time — clarity develops through awareness and experience.';
  }
  
  return {
    card_id: 'exploration_readiness',
    score: explorationScore,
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
function computeCareerClusters(signals: BPharmY2Signals, insightCards: InsightCard[]): CareerClusterFit[] {
  const clusters: CareerClusterFit[] = [];
  
  // Get insight card scores by ID
  const cardMap = new Map(insightCards.map(card => [card.card_id, card.score]));
  const structurePreference = cardMap.get('lab_practical_comfort') || 0;
  const financialPsychology = cardMap.get('financial_psychology') || 0;
  const careerAwareness = cardMap.get('career_awareness') || 0;
  const subjectAffinity = cardMap.get('subject_affinity') || 0;
  const interestsExpression = cardMap.get('interests_expression') || 0;
  
  // Cluster 1: Pharma Industry & Manufacturing
  clusters.push({
    cluster_id: 'pharma_industry',
    cluster_name: 'Pharma Industry & Manufacturing',
    score: (
      getSignalValue(signals, 'bpharm_y2_career_curiosity_manufacturing') * 0.25 +
      getSignalValue(signals, 'bpharm_y2_industry_formulation_signal') * 0.2 +
      getSignalValue(signals, 'bpharm_y2_structure_preference_high') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_qa_qc_fit') * 0.15 +
      structurePreference * 0.15 +
      financialPsychology * 0.1
    ),
    rank: 0,
  });
  
  // Cluster 2: Pharmaceutical Research & Higher Studies
  clusters.push({
    cluster_id: 'research_higher_studies',
    cluster_name: 'Pharmaceutical Research & Higher Studies',
    score: (
      getSignalValue(signals, 'bpharm_y2_career_curiosity_academic') * 0.25 +
      getSignalValue(signals, 'bpharm_y2_pg_direction_mpharm') * 0.2 +
      getSignalValue(signals, 'bpharm_y2_conceptual_priority_high') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_theory_tolerance_high') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_research_orientation') * 0.1 +
      getSignalValue(signals, 'bpharm_y2_teaching_signal_high') * 0.1 +
      (1 - financialPsychology) * 0.05 // Lower financial pressure
    ),
    rank: 0,
  });
  
  // Cluster 3: Clinical & Healthcare Systems
  clusters.push({
    cluster_id: 'clinical_healthcare',
    cluster_name: 'Clinical & Healthcare Systems',
    score: (
      getSignalValue(signals, 'bpharm_y2_career_curiosity_clinical') * 0.25 +
      getSignalValue(signals, 'bpharm_y2_clinical_application_interest') * 0.2 +
      getSignalValue(signals, 'bpharm_y2_medical_comm_signal_high') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_work_environment_people') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_patient_safety_focus') * 0.1 +
      getSignalValue(signals, 'bpharm_y2_orientation_type_people') * 0.1 +
      getSignalValue(signals, 'bpharm_y2_pg_direction_clinical') * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 4: Regulatory, Compliance & Policy
  clusters.push({
    cluster_id: 'regulatory_compliance',
    cluster_name: 'Regulatory, Compliance & Policy',
    score: (
      getSignalValue(signals, 'bpharm_y2_career_curiosity_regulatory') * 0.25 +
      getSignalValue(signals, 'bpharm_y2_skill_interest_regulatory_writing') * 0.2 +
      getSignalValue(signals, 'bpharm_y2_compliance_orientation') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_structure_preference_high') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_routine_stability_high') * 0.1 +
      getSignalValue(signals, 'bpharm_y2_lifestyle_bias_stability') * 0.1 +
      structurePreference * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 5: Commercial & Medical Communication
  clusters.push({
    cluster_id: 'commercial_communication',
    cluster_name: 'Commercial & Medical Communication',
    score: (
      getSignalValue(signals, 'bpharm_y2_career_curiosity_commercial') * 0.25 +
      getSignalValue(signals, 'bpharm_y2_expression_speaking') * 0.2 +
      getSignalValue(signals, 'bpharm_y2_medical_comm_signal_high') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_orientation_type_people') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_skill_interest_communication') * 0.1 +
      getSignalValue(signals, 'bpharm_y2_risk_appetite_medium') * 0.1 +
      interestsExpression * 0.05
    ),
    rank: 0,
  });
  
  // Cluster 6: Transition & Pivot Paths
  clusters.push({
    cluster_id: 'transition_pivot',
    cluster_name: 'Transition & Pivot Paths',
    score: (
      getSignalValue(signals, 'bpharm_y2_pg_direction_mba') * 0.25 +
      getSignalValue(signals, 'bpharm_y2_skill_interest_business') * 0.2 +
      getSignalValue(signals, 'bpharm_y2_degree_alignment_low') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_adaptability_high') * 0.15 +
      getSignalValue(signals, 'bpharm_y2_lifestyle_bias_flexibility') * 0.1 +
      getSignalValue(signals, 'bpharm_y2_orientation_type_concepts') * 0.1 +
      (1 - careerAwareness) * 0.05 // Lower pharma alignment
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
// MICRO-STIMULATION COMPUTATIONS
// =====================================================

/**
 * Compute micro-stimulations based on insight cards and signals (Year 2: 2 cards each, max 3 selected)
 */
function computeMicroStimulations(signals: BPharmY2Signals, insightCards: InsightCard[]): MicroStimulation[] {
  const cardMap = new Map(insightCards.map(card => [card.card_id, card.score]));
  
  const structurePreference = cardMap.get('lab_practical_comfort') || 0;
  const subjectAffinity = cardMap.get('subject_affinity') || 0;
  const careerAwareness = cardMap.get('career_awareness') || 0;
  const explorationReadiness = cardMap.get('exploration_readiness') || 0;
  const interestsExpression = cardMap.get('interests_expression') || 0;
  const thinkingStyle = cardMap.get('thinking_learning_style') || 0;
  const financialPsychology = cardMap.get('financial_psychology') || 0;
  
  const stimulations: MicroStimulation[] = [
    {
      stimulation_id: 'pharma_industry_exploration',
      stimulation_name: 'Pharma Industry & Manufacturing (Exploration)',
      score: structurePreference >= 0.5 && getSignalValue(signals, 'bpharm_y2_lab_orientation_medium') >= 0.5
        ? (structurePreference * 0.4 + getSignalValue(signals, 'bpharm_y2_industry_formulation_signal') * 0.3 + getSignalValue(signals, 'bpharm_y2_career_curiosity_manufacturing') * 0.3)
        : 0,
      selected: false,
      card1: 'You start noticing how systems, SOPs, and processes actually work. Learning feels structured and predictable, sometimes repetitive.',
      card2: 'Some discover they value stability and clarity more than excitement. Others realize routine drains them.',
    },
    {
      stimulation_id: 'clinical_research_exploration',
      stimulation_name: 'Clinical Research & CRO Ecosystem',
      score: subjectAffinity >= 0.5 && getSignalValue(signals, 'bpharm_y2_conceptual_priority_high') >= 0.5
        ? (subjectAffinity * 0.4 + getSignalValue(signals, 'bpharm_y2_career_curiosity_clinical') * 0.3 + thinkingStyle * 0.3)
        : 0,
      selected: false,
      card1: 'Exploration involves reading protocols, understanding data, and observing how research decisions are made.',
      card2: 'Many realize accuracy and patience matter more here than speed or visibility.',
    },
    {
      stimulation_id: 'regulatory_compliance_exploration',
      stimulation_name: 'Quality, Regulatory & Compliance',
      score: structurePreference >= 0.6 && getSignalValue(signals, 'bpharm_y2_compliance_orientation') >= 0.5
        ? (structurePreference * 0.4 + getSignalValue(signals, 'bpharm_y2_career_curiosity_regulatory') * 0.3 + getSignalValue(signals, 'bpharm_y2_skill_interest_regulatory_writing') * 0.3)
        : 0,
      selected: false,
      card1: 'You interact with guidelines, formats, and standards. Learning is precise and rule-bound.',
      card2: 'Some feel reassured by clarity. Others feel constrained by structure.',
    },
    {
      stimulation_id: 'commercial_business_exploration',
      stimulation_name: 'Commercial / Business Side of Pharma',
      score: interestsExpression >= 0.5 && getSignalValue(signals, 'bpharm_y2_expression_speaking') >= 0.5
        ? (interestsExpression * 0.4 + getSignalValue(signals, 'bpharm_y2_career_curiosity_commercial') * 0.3 + getSignalValue(signals, 'bpharm_y2_skill_interest_communication') * 0.3)
        : 0,
      selected: false,
      card1: 'You shift from substances to people — conversations, persuasion, and understanding markets.',
      card2: 'Many realize success depends more on initiative and clarity than technical depth.',
    },
    {
      stimulation_id: 'academic_teaching_exploration',
      stimulation_name: 'Academic & Teaching Foundation',
      score: thinkingStyle >= 0.6 && getSignalValue(signals, 'bpharm_y2_teaching_signal_high') >= 0.5 && (1 - financialPsychology) >= 0.4
        ? (thinkingStyle * 0.4 + getSignalValue(signals, 'bpharm_y2_career_curiosity_academic') * 0.3 + (1 - financialPsychology) * 0.3)
        : 0,
      selected: false,
      card1: 'You spend time understanding concepts deeply and explaining them to others.',
      card2: 'Some feel energized by depth. Others realize they want faster feedback loops.',
    },
    {
      stimulation_id: 'flexible_hybrid_exploration',
      stimulation_name: 'Flexible / Hybrid Exploration',
      score: explorationReadiness >= 0.4 && careerAwareness < 0.5 && getSignalValue(signals, 'bpharm_y2_adaptability_high') >= 0.5
        ? (explorationReadiness * 0.4 + getSignalValue(signals, 'bpharm_y2_adaptability_high') * 0.3 + (1 - careerAwareness) * 0.3)
        : 0,
      selected: false,
      card1: 'You experiment across skills, roles, and interests without locking yourself into one identity.',
      card2: 'Exploration works best with intention — without it, confusion can grow.',
    },
  ];
  
  // Select top 3 stimulations (avoid conflicting: Industry + Academic)
  stimulations.sort((a, b) => b.score - a.score);
  const selected = stimulations.filter(s => s.score > 0);
  
  // Avoid showing Industry + Academic together
  const hasIndustry = selected.some(s => s.stimulation_id === 'pharma_industry_exploration');
  const hasAcademic = selected.some(s => s.stimulation_id === 'academic_teaching_exploration');
  
  if (hasIndustry && hasAcademic && selected.length > 2) {
    // Remove the lower-scored one if both are in top 3
    const industryIndex = selected.findIndex(s => s.stimulation_id === 'pharma_industry_exploration');
    const academicIndex = selected.findIndex(s => s.stimulation_id === 'academic_teaching_exploration');
    if (industryIndex < 3 && academicIndex < 3) {
      if (selected[industryIndex].score < selected[academicIndex].score) {
        selected.splice(industryIndex, 1);
      } else {
        selected.splice(academicIndex, 1);
      }
    }
  }
  
  const finalSelected = selected.slice(0, 3);
  finalSelected.forEach(s => s.selected = true);
  
  return stimulations;
}

// =====================================================
// MAIN ANALYTICS COMPUTATION
// =====================================================

/**
 * Compute B.Pharm Year 2 analytics
 */
export function computeBPharmY2Analytics(signals: BPharmY2Signals): BPharmY2Analytics {
  // Compute all insight cards
  const insightCards: InsightCard[] = [
    computeSubjectAffinity(signals),
    computeLabPracticalComfort(signals),
    computeThinkingLearningStyle(signals),
    computeInterestsExpression(signals),
    computeSkillCuriosity(signals),
    computeCareerAwareness(signals),
    computeFinancialPsychology(signals),
    computeExplorationReadiness(signals),
  ];
  
  // Compute career clusters
  const careerClusters = computeCareerClusters(signals, insightCards);
  const topClusters = careerClusters.slice(0, 3).map(c => c.cluster_id);
  
  // Compute micro-stimulations
  const stimulations = computeMicroStimulations(signals, insightCards);
  const selectedStimulations = stimulations.filter(s => s.selected);
  
  return {
    insight_cards: insightCards,
    career_clusters: careerClusters,
    top_clusters: topClusters,
    stimulations,
    selected_stimulations: selectedStimulations,
  };
}

