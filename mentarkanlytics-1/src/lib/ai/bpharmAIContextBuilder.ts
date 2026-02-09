/**
 * B.PHARM YEAR 4 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for AI prompts from B.Pharm Year 4 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 * 
 * PRINCIPLE: AI receives only processed context, never raw answers.
 * This keeps AI context-aware but powerless.
 */

import { BPharmY4Analytics, BPharmY4Signals, InsightCard } from '../analytics/bpharm-y4-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY4AIContext {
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
  
  // Career bias (from cluster interests)
  career_bias: Array<'industry' | 'clinical' | 'regulatory' | 'research' | 'business' | 'teaching' | 'mixed'>;
  
  // Financial & constraint profile
  financial_pressure: 'low' | 'medium' | 'high';
  income_priority: 'immediate' | 'balanced' | 'delayed';
  mobility: 'low' | 'medium' | 'high';
  
  // Psychology flags (from signals)
  psychology_flags: Array<
    'finance_anxiety' | 
    'family_pressure' | 
    'burnout_risk' | 
    'decision_paralysis' |
    'comparison_pressure' |
    'time_anxiety'
  >;
  
  // Commitment & confidence
  commitment_readiness: 'low' | 'medium' | 'high';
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

function getBand(value: number): 'low' | 'moderate' | 'high' {
  if (value < 0.33) return 'low';
  if (value < 0.67) return 'moderate';
  return 'high';
}

function scoreToBandLabel(score: number): 'low' | 'medium' | 'high' {
  if (score < 0.33) return 'low';
  if (score < 0.67) return 'medium';
  return 'high';
}

function getFinancialPressure(incomeUrgency: number, financialPressure: number, familySupport: number): 'low' | 'medium' | 'high' {
  // Higher urgency + higher pressure + lower support = higher financial pressure
  const combined = (incomeUrgency + financialPressure + (1 - familySupport)) / 3;
  if (combined < 0.33) return 'low';
  if (combined < 0.67) return 'medium';
  return 'high';
}

function getIncomePriority(incomeUrgency: number, financialPressure: number): 'immediate' | 'balanced' | 'delayed' {
  const combined = (incomeUrgency + financialPressure) / 2;
  if (combined >= 0.67) return 'immediate';
  if (combined >= 0.33) return 'balanced';
  return 'delayed';
}

function getMobility(mobilitySignal: number): 'low' | 'medium' | 'high' {
  return scoreToBandLabel(mobilitySignal);
}

function extractPsychologyFlags(signals: BPharmY4Signals): Array<
  'finance_anxiety' | 
  'family_pressure' | 
  'burnout_risk' | 
  'decision_paralysis' |
  'comparison_pressure' |
  'time_anxiety'
> {
  const flags: Array<string> = [];
  
  // These would come from question responses, for now infer from signals
  if (signals.bpharm_financial_pressure > 0.67) flags.push('finance_anxiety');
  if (signals.bpharm_family_support < 0.33) flags.push('family_pressure');
  if (signals.bpharm_burnout_risk > 0.67) flags.push('burnout_risk');
  if (signals.bpharm_decision_validation_need > 0.67 && signals.bpharm_decision_confidence < 0.33) {
    flags.push('decision_paralysis');
  }
  if (signals.bpharm_regret_time_fear > 0.67) flags.push('time_anxiety');
  
  return flags as Array<'finance_anxiety' | 'family_pressure' | 'burnout_risk' | 'decision_paralysis' | 'comparison_pressure' | 'time_anxiety'>;
}

function getCareerBias(clusters: BPharmY4Analytics['career_clusters']): Array<'industry' | 'clinical' | 'regulatory' | 'research' | 'business' | 'teaching' | 'mixed'> {
  const bias: Array<string> = [];
  const top3 = clusters.slice(0, 3);
  
  top3.forEach(cluster => {
    if (cluster.cluster_id === 'pharma_industry') bias.push('industry');
    else if (cluster.cluster_id === 'clinical_healthcare') bias.push('clinical');
    else if (cluster.cluster_id === 'regulatory_compliance') bias.push('regulatory');
    else if (cluster.cluster_id === 'research_higher_studies') bias.push('research');
    else if (cluster.cluster_id === 'commercial_communication') bias.push('business');
    else if (cluster.cluster_id === 'research_higher_studies') bias.push('teaching');
  });
  
  if (bias.length === 0) bias.push('mixed');
  
  return bias as Array<'industry' | 'clinical' | 'regulatory' | 'research' | 'business' | 'teaching' | 'mixed'>;
}

function getSubjectAffinity(signals: BPharmY4Signals): {
  pharmacology: 'high' | 'medium' | 'low';
  pharmaceutics: 'high' | 'medium' | 'low';
  chemistry: 'high' | 'medium' | 'low';
  pharmacognosy: 'high' | 'medium' | 'low';
} {
  // These would come from question responses about subject strength
  // For now, return medium as default (would be populated from actual responses)
  return {
    pharmacology: 'medium',
    pharmaceutics: 'medium',
    chemistry: 'medium',
    pharmacognosy: 'medium',
  };
}

function getLabOrientation(signals: BPharmY4Signals): 'high' | 'medium' | 'low' {
  // Would come from lab_affinity signal
  // For now, infer from plant_fit and clinical_fit
  const labScore = (signals.bpharm_plant_fit + signals.bpharm_clinical_fit) / 2;
  return scoreToBandLabel(labScore);
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from B.Pharm Year 4 analytics
 */
export function buildBPharmY4AIContext(
  analytics: BPharmY4Analytics,
  signals: BPharmY4Signals,
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  }
): BPharmY4AIContext {
  // Extract dominant signals from insight cards (top 8-12)
  const dominantSignals = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map(card => ({
      signal_id: card.card_id,
      signal_name: card.card_id.replace(/_/g, ' '),
      score: card.score,
      band: card.band,
    }));
  
  // Extract secondary signals (next 8-10 from remaining cards or signal scores)
  // For now, use remaining insight cards
  const secondarySignals = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(12, 20)
    .map(card => ({
      signal_id: card.card_id,
      signal_name: card.card_id.replace(/_/g, ' '),
      score: card.score,
      band: card.band,
    }));
  
  // Get commitment readiness from decision confidence card
  const decisionCard = analytics.insight_cards.find(c => c.card_id === 'decision_confidence');
  const commitmentReadiness = decisionCard 
    ? (decisionCard.band === 'high' ? 'high' : decisionCard.band === 'moderate' ? 'medium' : 'low')
    : 'medium';
  
  // Get confidence score (average of all insight card scores)
  const confidenceScore = analytics.insight_cards.reduce((sum, card) => sum + card.score, 0) / analytics.insight_cards.length;
  
  return {
    degree: 'B.Pharm',
    year: 4,
    
    dominant_signals: dominantSignals,
    secondary_signals: secondarySignals,
    
    subject_affinity: getSubjectAffinity(signals),
    lab_orientation: getLabOrientation(signals),
    
    career_bias: getCareerBias(analytics.career_clusters),
    
    financial_pressure: getFinancialPressure(
      signals.bpharm_income_urgency,
      signals.bpharm_financial_pressure,
      signals.bpharm_family_support
    ),
    income_priority: getIncomePriority(signals.bpharm_income_urgency, signals.bpharm_financial_pressure),
    mobility: 'medium', // Would be derived from location signals if available
    
    psychology_flags: extractPsychologyFlags(signals),
    
    commitment_readiness: commitmentReadiness as 'low' | 'medium' | 'high',
    confidence_score: confidenceScore,
    
    insight_cards: analytics.insight_cards.map(card => ({
      card_id: card.card_id,
      band: card.band,
      description: card.description,
    })),
    
    top_clusters: analytics.career_clusters.slice(0, 3).map(cluster => ({
      cluster_id: cluster.cluster_id,
      cluster_name: cluster.cluster_name,
      score: cluster.score,
    })),
    
    logic_version: 'bpharm_y4_v1',
  };
}

