/**
 * BCA Analytics Builder
 */

export interface BCASignals {
  problem_decomposition?: number;
  programming_logic_entry?: number;
  analytical_handling?: number;
  application_reasoning?: number;
  systems_thinking?: number;
  execution_endurance?: number;
  transition_readiness?: number;
  [key: string]: number | undefined;
}

export interface InsightCard {
  card_id: string;
  score: number;
  band: 'low' | 'moderate' | 'high';
  description: string;
}

export interface BCAAnalytics {
  user_id?: string;
  year: 1 | 2 | 3;
  insight_cards: InsightCard[];
  top_clusters: string[];
  signals_summary: string;
}

export function computeBCAAnalytics(signals: BCASignals, year: 1 | 2 | 3): BCAAnalytics {
  const insightCards: InsightCard[] = [];
  
  const programmingLogicScore = (
    (signals.programming_logic_entry || 0) * 0.4 +
    (signals.problem_decomposition || 0) * 0.3 +
    (signals.analytical_handling || 0) * 0.3
  );
  
  insightCards.push({
    card_id: 'programming_logic',
    score: programmingLogicScore,
    band: programmingLogicScore < 0.33 ? 'low' : programmingLogicScore < 0.67 ? 'moderate' : 'high',
    description: programmingLogicScore > 0.67
      ? 'Strong foundational programming logic and problem-solving abilities.'
      : programmingLogicScore > 0.33
      ? 'Developing programming logic and problem-solving skills.'
      : 'Building foundational programming logic understanding.'
  });
  
  if (year >= 2) {
    const systemsThinkingScore = (
      (signals.systems_thinking || 0) * 0.5 +
      (signals.application_reasoning || 0) * 0.3 +
      (signals.problem_decomposition || 0) * 0.2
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
  
  const executionScore = (
    (signals.execution_endurance || 0) * 0.6 +
    (signals.transition_readiness || 0) * 0.4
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
  
  const topSignals = Object.entries(signals)
    .filter(([_, value]) => value && value > 0.5)
    .sort(([_, a], [__, b]) => (b || 0) - (a || 0))
    .slice(0, 5)
    .map(([key]) => key.replace(/_/g, ' '));
  
  return {
    year,
    insight_cards: insightCards,
    top_clusters: ['Software Development', 'Web Development', 'Mobile Development', 'Systems Administration'],
    signals_summary: topSignals.length > 0 ? `Strong signals: ${topSignals.join(', ')}` : 'Building foundational signals'
  };
}

