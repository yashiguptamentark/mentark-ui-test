/**
 * B.Sc Physics Analytics Builder
 * 
 * Uses existing B.Sc Physics analytics structure
 */

import { BScPhysicsY1Analytics, BScPhysicsY1Signals } from '@/lib/analytics/bsc-physics-y1-analytics';
import { BScPhysicsY2Analytics, BScPhysicsY2Signals } from '@/lib/analytics/bsc-physics-y2-analytics';
import { BScPhysicsY3Analytics, BScPhysicsY3Signals } from '@/lib/analytics/bsc-physics-y3-analytics';

export type BScPhysicsAnalytics = BScPhysicsY1Analytics | BScPhysicsY2Analytics | BScPhysicsY3Analytics;
export type BScPhysicsSignals = BScPhysicsY1Signals | BScPhysicsY2Signals | BScPhysicsY3Signals;

export interface InsightCard {
  card_id: string;
  score: number;
  band: 'low' | 'moderate' | 'high';
  description: string;
}

export interface BScPhysicsAnalyticsStructured {
  user_id?: string;
  year: 1 | 2 | 3;
  insight_cards: InsightCard[];
  top_clusters: string[];
  signals_summary: string;
  // Keep original analytics for compatibility
  original_analytics: BScPhysicsAnalytics;
}

/**
 * Convert existing Physics analytics to structured format
 */
export function computeBScPhysicsAnalytics(
  analytics: BScPhysicsAnalytics,
  signals: BScPhysicsSignals,
  year: 1 | 2 | 3,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScPhysicsAnalyticsStructured {
  const insightCards: InsightCard[] = [];
  
  // Extract key metrics from existing analytics
  if (year === 1) {
    const y1Analytics = analytics as BScPhysicsY1Analytics;
    const y1Signals = signals as BScPhysicsY1Signals;
    
    // Research interest
    const researchScore = y1Signals.research_interest || 0;
    insightCards.push({
      card_id: 'research_interest',
      score: researchScore,
      band: researchScore < 0.33 ? 'low' : researchScore < 0.67 ? 'moderate' : 'high',
      description: researchScore > 0.67
        ? 'Strong interest in research and academic paths.'
        : researchScore > 0.33
        ? 'Developing research interest.'
        : 'Building research awareness.'
    });
    
    // Mathematical readiness
    const mathScore = (y1Signals.calculus_comfort || 0) * 0.5 + (y1Signals.algebra_strength || 0) * 0.5;
    insightCards.push({
      card_id: 'mathematical_readiness',
      score: mathScore,
      band: mathScore < 0.33 ? 'low' : mathScore < 0.67 ? 'moderate' : 'high',
      description: mathScore > 0.67
        ? 'Strong mathematical foundation for physics.'
        : mathScore > 0.33
        ? 'Developing mathematical skills.'
        : 'Building mathematical foundation.'
    });
    
    // Experimental affinity
    const expScore = (y1Signals.experimental_affinity || 0) * 0.5 + (y1Signals.lab_comfort || 0) * 0.5;
    insightCards.push({
      card_id: 'experimental_affinity',
      score: expScore,
      band: expScore < 0.33 ? 'low' : expScore < 0.67 ? 'moderate' : 'high',
      description: expScore > 0.67
        ? 'Strong comfort with experimental work and lab environments.'
        : expScore > 0.33
        ? 'Developing experimental skills.'
        : 'Building experimental capabilities.'
    });
  }
  
  // Top clusters from existing structure
  const topClusters = [
    'Research & Academia',
    'Data Science',
    'Teaching',
    'Industry Applications',
    'Space/Astronomy'
  ];
  
  const topSignals = Object.entries(signals)
    .filter(([_, value]) => typeof value === 'number' && value > 0.5)
    .sort(([_, a], [__, b]) => (b as number) - (a as number))
    .slice(0, 5)
    .map(([key]) => key.replace(/_/g, ' '));
  
  return {
    year,
    insight_cards: insightCards,
    top_clusters: topClusters,
    signals_summary: topSignals.length > 0 ? `Strong signals: ${topSignals.join(', ')}` : 'Building foundational signals',
    original_analytics: analytics
  };
}

