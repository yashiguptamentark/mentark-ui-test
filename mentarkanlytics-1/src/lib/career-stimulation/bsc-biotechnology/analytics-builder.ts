/**
 * B.Sc Biotechnology Analytics Builder
 * 
 * Fetches and structures analytics signals for B.Sc Biotechnology career stimulation
 */

export interface BScBiotechSignals {
  // Year 1 signals
  lab_literacy_entry?: number;
  biological_process_entry?: number;
  
  // Year 2 signals
  systems_thinking_entry?: number;
  experimental_reasoning?: number;
  
  // Year 3 signals
  research_reasoning_readiness?: number;
  biological_synthesis_capability?: number;
  
  // Shared psychological signals
  conceptual_integration?: number;
  theory_application_ability?: number;
  comparative_reasoning?: number;
  learning_stability?: number;
  effort_sustainability?: number;
  stress_reactivity?: number;
  ambiguity_tolerance?: number;
  intellectual_endurance?: number;
  [key: string]: number | undefined;
}

export interface InsightCard {
  card_id: string;
  score: number;
  band: 'low' | 'moderate' | 'high';
  description: string;
}

export interface BScBiotechAnalytics {
  user_id?: string;
  year: 1 | 2 | 3;
  insight_cards: InsightCard[];
  top_clusters: string[];
  signals_summary: string;
}

/**
 * Compute basic analytics from signals
 */
export function computeBScBiotechAnalytics(
  signals: BScBiotechSignals,
  year: 1 | 2 | 3
): BScBiotechAnalytics {
  const insightCards: InsightCard[] = [];
  
  // Compute lab and research readiness (Year 1-3)
  const labReadinessScore = (
    (signals.lab_literacy_entry || 0) * 0.4 +
    (signals.biological_process_entry || 0) * 0.3 +
    (signals.experimental_reasoning || 0) * 0.2 +
    (signals.research_reasoning_readiness || 0) * 0.1
  );
  
  insightCards.push({
    card_id: 'lab_research_readiness',
    score: labReadinessScore,
    band: labReadinessScore < 0.33 ? 'low' : labReadinessScore < 0.67 ? 'moderate' : 'high',
    description: labReadinessScore > 0.67
      ? 'Strong foundational lab literacy and research readiness.'
      : labReadinessScore > 0.33
      ? 'Developing lab skills and research capabilities.'
      : 'Building foundational lab and research understanding.'
  });
  
  // Compute systems thinking (Year 2-3)
  if (year >= 2) {
    const systemsThinkingScore = (
      (signals.systems_thinking_entry || 0) * 0.5 +
      (signals.biological_synthesis_capability || 0) * 0.3 +
      (signals.conceptual_integration || 0) * 0.2
    );
    
    insightCards.push({
      card_id: 'systems_thinking',
      score: systemsThinkingScore,
      band: systemsThinkingScore < 0.33 ? 'low' : systemsThinkingScore < 0.67 ? 'moderate' : 'high',
      description: systemsThinkingScore > 0.67
        ? 'Strong ability to understand biological systems and interactions.'
        : systemsThinkingScore > 0.33
        ? 'Developing systems thinking and biological synthesis capabilities.'
        : 'Building systems thinking understanding.'
    });
  }
  
  // Compute research capability
  const researchCapabilityScore = (
    (signals.research_reasoning_readiness || 0) * 0.4 +
    (signals.experimental_reasoning || 0) * 0.3 +
    (signals.intellectual_endurance || 0) * 0.2 +
    (signals.ambiguity_tolerance || 0) * 0.1
  );
  
  insightCards.push({
    card_id: 'research_capability',
    score: researchCapabilityScore,
    band: researchCapabilityScore < 0.33 ? 'low' : researchCapabilityScore < 0.67 ? 'moderate' : 'high',
    description: researchCapabilityScore > 0.67
      ? 'Strong research reasoning and experimental design capabilities.'
      : researchCapabilityScore > 0.33
      ? 'Developing research reasoning and experimental skills.'
      : 'Building research and experimental capabilities.'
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
  
  // Default top clusters
  const topClusters = [
    'Research & Academia',
    'Pharmaceutical Industry',
    'Clinical Research'
  ];
  
  return {
    year,
    insight_cards: insightCards,
    top_clusters: topClusters,
    signals_summary: signalsSummary
  };
}

