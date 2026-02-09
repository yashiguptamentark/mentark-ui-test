/**
 * B.PHARM YEAR 3 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for AI prompts from B.Pharm Year 3 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 * 
 * PRINCIPLE: AI receives only processed context, never raw answers.
 * This keeps AI context-aware but powerless.
 */

import { BPharmY3Analytics, BPharmY3Signals, InsightCard } from '../analytics/bpharm-y3-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY3AIContext {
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

function getFinancialPressure(
  earlyIncomePriority: number,
  pgConstraint: number,
  financeAnxiety: number
): 'low' | 'medium' | 'high' {
  const combined = (earlyIncomePriority + pgConstraint + financeAnxiety) / 3;
  if (combined < 0.33) return 'low';
  if (combined < 0.67) return 'medium';
  return 'high';
}

function getIncomePriority(
  earlyIncomePriority: number,
  balancedGrowth: number,
  delayedReward: number
): 'immediate' | 'balanced' | 'delayed' {
  if (earlyIncomePriority >= 0.6) return 'immediate';
  if (delayedReward >= 0.6) return 'delayed';
  return 'balanced';
}

function getMobility(
  highMobility: number,
  selectiveMobility: number,
  regionalConstraint: number,
  lowMobility: number
): 'low' | 'medium' | 'high' {
  if (highMobility >= 0.5) return 'high';
  if (selectiveMobility >= 0.5 || regionalConstraint >= 0.5) return 'medium';
  return 'low';
}

function extractPsychologyFlags(signals: BPharmY3Signals): Array<
  'finance_anxiety' | 
  'family_pressure' | 
  'burnout_risk' | 
  'decision_paralysis' |
  'comparison_pressure' |
  'time_anxiety'
> {
  const flags: Array<string> = [];
  
  if (signals.bpharm_finance_anxiety && signals.bpharm_finance_anxiety > 0.5) flags.push('finance_anxiety');
  if (signals.bpharm_family_pressure && signals.bpharm_family_pressure > 0.5) flags.push('family_pressure');
  if (signals.bpharm_burnout_risk_y3 && signals.bpharm_burnout_risk_y3 > 0.67) flags.push('burnout_risk');
  if (signals.bpharm_decision_anxiety && signals.bpharm_decision_anxiety > 0.67) flags.push('decision_paralysis');
  if (signals.bpharm_comparison_stress && signals.bpharm_comparison_stress > 0.5) flags.push('comparison_pressure');
  if (signals.bpharm_time_pressure && signals.bpharm_time_pressure > 0.67) flags.push('time_anxiety');
  
  return flags as Array<'finance_anxiety' | 'family_pressure' | 'burnout_risk' | 'decision_paralysis' | 'comparison_pressure' | 'time_anxiety'>;
}

function getCareerBias(clusters: BPharmY3Analytics['career_clusters']): Array<'industry' | 'clinical' | 'regulatory' | 'research' | 'business' | 'teaching' | 'mixed'> {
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

function getSubjectAffinity(signals: BPharmY3Signals): {
  pharmacology: 'high' | 'medium' | 'low';
  pharmaceutics: 'high' | 'medium' | 'low';
  chemistry: 'high' | 'medium' | 'low';
  pharmacognosy: 'high' | 'medium' | 'low';
} {
  // Infer from clinical orientation, industry process fit, chemical reasoning, natural products interest
  const pharmacologyScore = (signals.bpharm_clinical_orientation || 0) + (signals.bpharm_neuro_clinical_interest || 0) + (signals.bpharm_therapeutic_logic || 0);
  const pharmaceuticsScore = (signals.bpharm_industry_process_fit || 0) + (signals.bpharm_manufacturing_interest || 0) + (signals.bpharm_production_orientation || 0);
  const chemistryScore = (signals.bpharm_chemical_reasoning || 0) + (signals.bpharm_chemical_creation_interest || 0) + (signals.bpharm_drug_design_interest || 0);
  const pharmacognosyScore = (signals.bpharm_natural_products_interest || 0) + (signals.bpharm_natural_medicine_interest || 0) + (signals.bpharm_compound_isolation_interest || 0);
  
  return {
    pharmacology: scoreToBandLabel(pharmacologyScore / 3),
    pharmaceutics: scoreToBandLabel(pharmaceuticsScore / 3),
    chemistry: scoreToBandLabel(chemistryScore / 3),
    pharmacognosy: scoreToBandLabel(pharmacognosyScore / 3),
  };
}

function getLabOrientation(signals: BPharmY3Signals): 'high' | 'medium' | 'low' {
  const labScore = (
    (signals.bpharm_lab_energy_high || 0) * 2 +
    (signals.bpharm_lab_energy_medium || 0) * 1 +
    (1 - (signals.bpharm_lab_aversion || 0)) +
    (1 - (signals.bpharm_practical_disengagement || 0))
  ) / 4;
  return scoreToBandLabel(labScore);
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from B.Pharm Year 3 analytics
 */
export function buildBPharmY3AIContext(
  analytics: BPharmY3Analytics,
  signals: BPharmY3Signals
): BPharmY3AIContext {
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
  
  // Extract secondary signals (next 8-10 from remaining cards)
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
    year: 3,
    
    dominant_signals: dominantSignals,
    secondary_signals: secondarySignals,
    
    subject_affinity: getSubjectAffinity(signals),
    lab_orientation: getLabOrientation(signals),
    
    career_bias: getCareerBias(analytics.career_clusters),
    
    financial_pressure: getFinancialPressure(
      signals.bpharm_early_income_priority || 0,
      signals.bpharm_pg_constraint || 0,
      signals.bpharm_finance_anxiety || 0
    ),
    income_priority: getIncomePriority(
      signals.bpharm_early_income_priority || 0,
      signals.bpharm_balanced_growth || 0,
      signals.bpharm_delayed_reward_tolerance || 0
    ),
    mobility: getMobility(
      signals.bpharm_high_mobility || 0,
      signals.bpharm_selective_mobility || 0,
      signals.bpharm_regional_constraint || 0,
      signals.bpharm_low_mobility || 0
    ),
    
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
    
    logic_version: 'bpharm_y3_v1',
  };
}

