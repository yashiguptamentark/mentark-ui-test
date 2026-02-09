/**
 * B.PHARM YEAR 2 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for AI prompts from B.Pharm Year 2 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 * 
 * PRINCIPLE: AI receives only processed context, never raw answers.
 * This keeps AI context-aware but powerless.
 * 
 * Year 2 Focus: Exploration, awareness, non-urgent discovery
 */

import { BPharmY2Analytics, BPharmY2Signals, InsightCard } from '../analytics/bpharm-y2-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY2AIContext {
  degree: string;
  year: number;
  
  // Top 8-12 dominant signals (from insight cards)
  dominant_signals: Array<{
    signal_id: string;
    signal_name: string;
    score: number;
    band: 'low' | 'moderate' | 'high';
  }>;
  
  // Next 8-10 secondary signals
  secondary_signals: Array<{
    signal_id: string;
    signal_name: string;
    score: number;
    band: 'low' | 'moderate' | 'high';
  }>;
  
  // Subject affinity (from signals)
  subject_affinity: {
    pharmacology: 'high' | 'medium' | 'low';
    pharmaceutics: 'high' | 'medium' | 'low';
    chemistry: 'high' | 'medium' | 'low';
    pharmacognosy: 'high' | 'medium' | 'low';
  };
  
  lab_orientation: 'high' | 'medium' | 'low';
  
  // Career curiosity (from cluster interests - Year 2 is exploratory)
  career_curiosity: Array<'industry' | 'clinical' | 'regulatory' | 'research' | 'business' | 'teaching' | 'mixed'>;
  
  // Financial & constraint profile (light for Year 2)
  financial_urgency: 'low' | 'medium' | 'high';
  financial_support: 'low' | 'medium' | 'high';
  mobility: 'low' | 'medium' | 'high';
  
  // Psychology flags (light for Year 2 - exploration-focused)
  psychology_flags: Array<
    'curiosity' | 
    'cautious' | 
    'stressed' |
    'comparison_anxiety'
  >;
  
  // Exploration & clarity (Year 2 specific)
  exploration_readiness: 'low' | 'medium' | 'high';
  clarity_band: 'clear' | 'exploratory' | 'low';
  confidence_score: number; // 0.0 - 1.0
  
  // Insight card summaries (for AI reference)
  insight_cards: Array<{
    card_id: string;
    band: 'low' | 'moderate' | 'high';
    description: string;
  }>;
  
  // Top career clusters (for path explanations)
  top_clusters: Array<{
    cluster_id: string;
    cluster_name: string;
    score: number;
  }>;
  
  // Logic version
  logic_version: string;
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function scoreToBandLabel(score: number): 'low' | 'medium' | 'high' {
  if (score < 0.33) return 'low';
  if (score < 0.67) return 'medium';
  return 'high';
}

function getFinancialUrgency(
  urgencyHigh: number,
  urgencyMedium: number,
  urgencyLow: number
): 'low' | 'medium' | 'high' {
  if (urgencyHigh >= 0.5) return 'high';
  if (urgencyLow >= 0.5) return 'low';
  return 'medium';
}

function getFinancialSupport(
  supportHigh: number,
  supportMedium: number,
  supportLow: number
): 'low' | 'medium' | 'high' {
  if (supportHigh >= 0.5) return 'high';
  if (supportLow >= 0.5) return 'low';
  return 'medium';
}

function getMobility(
  mobilityHigh: number,
  mobilityMedium: number,
  mobilityLow: number,
  mobilityVeryLow: number
): 'low' | 'medium' | 'high' {
  if (mobilityHigh >= 0.5) return 'high';
  if (mobilityMedium >= 0.5) return 'medium';
  return 'low';
}

function extractPsychologyFlags(signals: BPharmY2Signals): Array<
  'curiosity' | 
  'cautious' | 
  'stressed' |
  'comparison_anxiety'
> {
  const flags: Array<string> = [];
  
  if (signals.bpharm_y2_future_emotional_state_curious && signals.bpharm_y2_future_emotional_state_curious > 0.5) flags.push('curiosity');
  if (signals.bpharm_y2_future_emotional_state_cautious && signals.bpharm_y2_future_emotional_state_cautious > 0.5) flags.push('cautious');
  if (signals.bpharm_y2_future_emotional_state_stressed && signals.bpharm_y2_future_emotional_state_stressed > 0.5) flags.push('stressed');
  if (signals.bpharm_y2_comparison_sensitivity_negative && signals.bpharm_y2_comparison_sensitivity_negative > 0.5) flags.push('comparison_anxiety');
  
  return flags as Array<'curiosity' | 'cautious' | 'stressed' | 'comparison_anxiety'>;
}

function getCareerCuriosity(clusters: BPharmY2Analytics['career_clusters']): Array<'industry' | 'clinical' | 'regulatory' | 'research' | 'business' | 'teaching' | 'mixed'> {
  const curiosity: Array<string> = [];
  const top3 = clusters.slice(0, 3);
  
  top3.forEach(cluster => {
    if (cluster.cluster_id === 'pharma_industry') curiosity.push('industry');
    else if (cluster.cluster_id === 'clinical_healthcare') curiosity.push('clinical');
    else if (cluster.cluster_id === 'regulatory_compliance') curiosity.push('regulatory');
    else if (cluster.cluster_id === 'research_higher_studies') {
      curiosity.push('research');
      curiosity.push('teaching');
    }
    else if (cluster.cluster_id === 'commercial_communication') curiosity.push('business');
  });
  
  if (curiosity.length === 0) curiosity.push('mixed');
  
  return curiosity as Array<'industry' | 'clinical' | 'regulatory' | 'research' | 'business' | 'teaching' | 'mixed'>;
}

function getSubjectAffinity(signals: BPharmY2Signals): {
  pharmacology: 'high' | 'medium' | 'low';
  pharmaceutics: 'high' | 'medium' | 'low';
  chemistry: 'high' | 'medium' | 'low';
  pharmacognosy: 'high' | 'medium' | 'low';
} {
  // Use Year 2 signal names
  const pharmacologyScore = (signals.bpharm_y2_subject_affinity_pharmacology || 0) + (signals.bpharm_y2_clinical_application_interest || 0);
  const pharmaceuticsScore = (signals.bpharm_y2_subject_affinity_pharmaceutics || 0) + (signals.bpharm_y2_industry_formulation_signal || 0);
  const chemistryScore = (signals.bpharm_y2_subject_affinity_chemistry || 0) + (signals.bpharm_y2_analytical_depth_interest || 0);
  const pharmacognosyScore = (signals.bpharm_y2_subject_affinity_pharmacognosy || 0) + (signals.bpharm_y2_natural_medicine_interest || 0);
  
  return {
    pharmacology: scoreToBandLabel(Math.min(1, pharmacologyScore / 2)),
    pharmaceutics: scoreToBandLabel(Math.min(1, pharmaceuticsScore / 2)),
    chemistry: scoreToBandLabel(Math.min(1, chemistryScore / 2)),
    pharmacognosy: scoreToBandLabel(Math.min(1, pharmacognosyScore / 2)),
  };
}

function getLabOrientation(signals: BPharmY2Signals): 'high' | 'medium' | 'low' {
  const labScore = (
    (signals.bpharm_y2_lab_orientation_high || 0) * 2 +
    (signals.bpharm_y2_lab_orientation_medium || 0) * 1 +
    (1 - (signals.bpharm_y2_lab_aversion || 0)) +
    (1 - (signals.bpharm_y2_practical_disengagement || 0))
  ) / 4;
  return scoreToBandLabel(labScore);
}

function getExplorationReadiness(signals: BPharmY2Signals, explorationCard: InsightCard | undefined): 'low' | 'medium' | 'high' {
  if (explorationCard) {
    if (explorationCard.band === 'high') return 'high';
    if (explorationCard.band === 'moderate') return 'medium';
    return 'low';
  }
  
  // Fallback to signals
  const readinessScore = (
    (signals.bpharm_y2_readiness_for_exploration_high || 0) * 2 +
    (signals.bpharm_y2_readiness_for_exploration_medium || 0) * 1 +
    (signals.bpharm_y2_clarity_band_exploratory || 0)
  ) / 3;
  return scoreToBandLabel(readinessScore);
}

function getClarityBand(signals: BPharmY2Signals): 'clear' | 'exploratory' | 'low' {
  if (signals.bpharm_y2_clarity_band_clear && signals.bpharm_y2_clarity_band_clear > 0.5) return 'clear';
  if (signals.bpharm_y2_clarity_band_exploratory && signals.bpharm_y2_clarity_band_exploratory > 0.5) return 'exploratory';
  return 'low';
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from B.Pharm Year 2 analytics
 */
export function buildBPharmY2AIContext(
  analytics: BPharmY2Analytics,
  signals: BPharmY2Signals
): BPharmY2AIContext {
  // Extract dominant signals from insight cards (top 8)
  const dominantSignals = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(card => ({
      signal_id: card.card_id,
      signal_name: card.card_id.replace(/_/g, ' '),
      score: card.score,
      band: card.band,
    }));
  
  // Extract secondary signals (remaining cards, or duplicate for secondary)
  const secondarySignals = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(4, 8)
    .map(card => ({
      signal_id: card.card_id,
      signal_name: card.card_id.replace(/_/g, ' '),
      score: card.score,
      band: card.band,
    }));
  
  // Get exploration readiness from exploration readiness card
  const explorationCard = analytics.insight_cards.find(c => c.card_id === 'exploration_readiness');
  const explorationReadiness = getExplorationReadiness(signals, explorationCard);
  
  // Get clarity band
  const clarityBand = getClarityBand(signals);
  
  // Get confidence score (average of all insight card scores)
  const confidenceScore = analytics.insight_cards.reduce((sum, card) => sum + card.score, 0) / analytics.insight_cards.length;
  
  return {
    degree: 'B.Pharm',
    year: 2,
    
    dominant_signals: dominantSignals,
    secondary_signals: secondarySignals,
    
    subject_affinity: getSubjectAffinity(signals),
    lab_orientation: getLabOrientation(signals),
    
    career_curiosity: getCareerCuriosity(analytics.career_clusters),
    
    financial_urgency: getFinancialUrgency(
      signals.bpharm_y2_financial_urgency_high || 0,
      signals.bpharm_y2_financial_urgency_medium || 0,
      signals.bpharm_y2_financial_urgency_low || 0
    ),
    financial_support: getFinancialSupport(
      signals.bpharm_y2_financial_support_high || 0,
      signals.bpharm_y2_financial_support_medium || 0,
      signals.bpharm_y2_financial_support_low || 0
    ),
    mobility: getMobility(
      signals.bpharm_y2_mobility_high || 0,
      signals.bpharm_y2_mobility_medium || 0,
      signals.bpharm_y2_mobility_low || 0,
      signals.bpharm_y2_mobility_very_low || 0
    ),
    
    psychology_flags: extractPsychologyFlags(signals),
    
    exploration_readiness: explorationReadiness,
    clarity_band: clarityBand,
    confidence_score: confidenceScore,
    
    insight_cards: analytics.insight_cards.map(card => ({
      card_id: card.card_id,
      band: card.band,
      description: card.description,
    })),
    
    top_clusters: analytics.top_clusters
      .map(clusterId => analytics.career_clusters.find(c => c.cluster_id === clusterId))
      .filter((c): c is NonNullable<typeof c> => c !== undefined)
      .slice(0, 3)
      .map(cluster => ({
        cluster_id: cluster.cluster_id,
        cluster_name: cluster.cluster_name,
        score: cluster.score,
      })),
    
    logic_version: 'bpharm_y2_v1',
  };
}

