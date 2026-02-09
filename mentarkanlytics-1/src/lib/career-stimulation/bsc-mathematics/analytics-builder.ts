/**
 * B.Sc Mathematics Analytics Builder
 */

export interface BScMathSignals {
  logic_first_reasoning?: number;
  symbolic_decomposition?: number;
  conceptual_derivation_focus?: number;
  structural_thinking_entry?: number;
  stepwise_proof_processing?: number;
  proof_endurance?: number;
  axiomatic_reasoning_strength?: number;
  abstraction_tolerance_depth?: number;
  complexity_navigation?: number;
  mathematical_synthesis_orientation?: number;
  advanced_abstraction_endurance?: number;
  example_scaffold_dependence?: number;
  alternative_path_seeking?: number;
  practice_driven_confidence?: number;
  [key: string]: number | undefined;
}

export interface InsightCard {
  card_id: string;
  score: number;
  band: 'low' | 'moderate' | 'high';
  description: string;
}

export interface BScMathAnalytics {
  user_id?: string;
  year: 1 | 2 | 3;
  insight_cards: InsightCard[];
  top_clusters: string[];
  signals_summary: string;
}

export function computeBScMathAnalytics(signals: BScMathSignals, year: 1 | 2 | 3): BScMathAnalytics {
  const insightCards: InsightCard[] = [];
  
  const mathematicalReasoningScore = (
    (signals.logic_first_reasoning || 0) * 0.3 +
    (signals.symbolic_decomposition || 0) * 0.25 +
    (signals.conceptual_derivation_focus || 0) * 0.25 +
    (signals.structural_thinking_entry || 0) * 0.2
  );
  
  insightCards.push({
    card_id: 'mathematical_reasoning',
    score: mathematicalReasoningScore,
    band: mathematicalReasoningScore < 0.33 ? 'low' : mathematicalReasoningScore < 0.67 ? 'moderate' : 'high',
    description: mathematicalReasoningScore > 0.67
      ? 'Strong mathematical reasoning and conceptual understanding.'
      : mathematicalReasoningScore > 0.33
      ? 'Developing mathematical reasoning and conceptual skills.'
      : 'Building foundational mathematical reasoning.'
  });
  
  if (year >= 2) {
    const proofCapabilityScore = (
      (signals.proof_endurance || 0) * 0.4 +
      (signals.stepwise_proof_processing || 0) * 0.3 +
      (signals.axiomatic_reasoning_strength || 0) * 0.3
    );
    
    insightCards.push({
      card_id: 'proof_capability',
      score: proofCapabilityScore,
      band: proofCapabilityScore < 0.33 ? 'low' : proofCapabilityScore < 0.67 ? 'moderate' : 'high',
      description: proofCapabilityScore > 0.67
        ? 'Strong ability to work with proofs and abstract reasoning.'
        : proofCapabilityScore > 0.33
        ? 'Developing proof skills and abstract reasoning.'
        : 'Building proof and abstract reasoning capabilities.'
    });
  }
  
  const abstractionScore = (
    (signals.abstraction_tolerance_depth || 0) * 0.4 +
    (signals.mathematical_synthesis_orientation || 0) * 0.3 +
    (signals.advanced_abstraction_endurance || 0) * 0.3
  );
  
  insightCards.push({
    card_id: 'abstraction_capability',
    score: abstractionScore,
    band: abstractionScore < 0.33 ? 'low' : abstractionScore < 0.67 ? 'moderate' : 'high',
    description: abstractionScore > 0.67
      ? 'Strong tolerance for high levels of abstraction.'
      : abstractionScore > 0.33
      ? 'Developing abstraction tolerance and synthesis capabilities.'
      : 'Building abstraction and synthesis understanding.'
  });
  
  const topSignals = Object.entries(signals)
    .filter(([_, value]) => value && value > 0.5)
    .sort(([_, a], [__, b]) => (b || 0) - (a || 0))
    .slice(0, 5)
    .map(([key]) => key.replace(/_/g, ' '));
  
  return {
    year,
    insight_cards: insightCards,
    top_clusters: ['Pure Mathematics Research', 'Applied Mathematics', 'Data Science', 'Actuarial Science', 'Teaching'],
    signals_summary: topSignals.length > 0 ? `Strong signals: ${topSignals.join(', ')}` : 'Building foundational signals'
  };
}

