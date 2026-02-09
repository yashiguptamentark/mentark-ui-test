/**
 * B.Sc Computer Science Analytics Builder
 * 
 * Fetches and structures analytics signals for B.Sc CS career stimulation
 */

export interface BScCSSignals {
  // Year 1 signals
  logic_first_orientation?: number;
  algorithmic_reasoning_entry?: number;
  abstraction_decomposition?: number;
  math_to_computation_linking?: number;
  systematic_debugging?: number;
  
  // Year 2 signals
  problem_structuring_strength?: number;
  data_structure_reasoning?: number;
  systems_interaction_thinking?: number;
  
  // Year 3 signals
  advanced_systems_thinking?: number;
  complexity_navigation?: number;
  incremental_problem_solving?: number;
  
  // Psychological signals
  example_dependent_learning?: number;
  trial_error_preference?: number;
  analogy_based_understanding?: number;
  procedural_following?: number;
  practice_dependence?: number;
  pattern_lookup_dependency?: number;
  comfort_based_choice?: number;
  execution_endurance?: number;
  
  // Negative signals (for inverse scoring)
  syntax_reliance?: number;
  avoidant_engagement?: number;
  debugging_anxiety?: number;
  task_avoidance?: number;
  [key: string]: number | undefined;
}

export interface InsightCard {
  card_id: string;
  score: number;
  band: 'low' | 'moderate' | 'high';
  description: string;
}

export interface BScCSAnalytics {
  user_id?: string;
  year: 1 | 2 | 3;
  insight_cards: InsightCard[];
  top_clusters: string[];
  signals_summary: string;
}

/**
 * Compute basic analytics from signals
 */
export function computeBScCSAnalytics(
  signals: BScCSSignals,
  year: 1 | 2 | 3
): BScCSAnalytics {
  const insightCards: InsightCard[] = [];
  
  // Compute programming logic strength (Year 1-3)
  const programmingLogicScore = (
    (signals.logic_first_orientation || 0) * 0.3 +
    (signals.algorithmic_reasoning_entry || 0) * 0.3 +
    (signals.abstraction_decomposition || 0) * 0.2 +
    (signals.systematic_debugging || 0) * 0.2
  );
  
  insightCards.push({
    card_id: 'programming_logic_strength',
    score: programmingLogicScore,
    band: programmingLogicScore < 0.33 ? 'low' : programmingLogicScore < 0.67 ? 'moderate' : 'high',
    description: programmingLogicScore > 0.67 
      ? 'Strong foundational programming logic and reasoning abilities.'
      : programmingLogicScore > 0.33
      ? 'Developing programming logic and reasoning skills.'
      : 'Building foundational programming logic understanding.'
  });
  
  // Compute systems thinking (Year 2-3)
  if (year >= 2) {
    const systemsThinkingScore = (
      (signals.systems_interaction_thinking || 0) * 0.4 +
      (signals.problem_structuring_strength || 0) * 0.3 +
      (signals.data_structure_reasoning || 0) * 0.3
    );
    
    insightCards.push({
      card_id: 'systems_thinking',
      score: systemsThinkingScore,
      band: systemsThinkingScore < 0.33 ? 'low' : systemsThinkingScore < 0.67 ? 'moderate' : 'high',
      description: systemsThinkingScore > 0.67
        ? 'Strong ability to think about system interactions and architecture.'
        : systemsThinkingScore > 0.33
        ? 'Developing systems thinking and architectural understanding.'
        : 'Building systems thinking capabilities.'
    });
  }
  
  // Compute execution reliability
  const executionScore = (
    (signals.execution_endurance || 0) * 0.5 +
    (1 - (signals.task_avoidance || 0)) * 0.3 +
    (1 - (signals.avoidant_engagement || 0)) * 0.2
  );
  
  insightCards.push({
    card_id: 'execution_reliability',
    score: executionScore,
    band: executionScore < 0.33 ? 'low' : executionScore < 0.67 ? 'moderate' : 'high',
    description: executionScore > 0.67
      ? 'Strong ability to execute consistently on long-term projects.'
      : executionScore > 0.33
      ? 'Developing execution consistency and project completion skills.'
      : 'Building execution reliability and project management capabilities.'
  });
  
  // Build signals summary
  const topSignals = Object.entries(signals)
    .filter(([_, value]) => value && value > 0.5)
    .sort(([_, a], [__, b]) => (b || 0) - (a || 0))
    .slice(0, 5)
    .map(([key]) => key.replace(/_/g, ' '));
  
  const signalsSummary = topSignals.length > 0
    ? `Strong signals: ${topSignals.join(', ')}`
    : 'Building foundational signals';
  
  // Default top clusters (can be enhanced with actual cluster computation)
  const topClusters = [
    'Software Development',
    'Data Science',
    'Systems Engineering'
  ];
  
  return {
    year,
    insight_cards: insightCards,
    top_clusters: topClusters,
    signals_summary: signalsSummary
  };
}

