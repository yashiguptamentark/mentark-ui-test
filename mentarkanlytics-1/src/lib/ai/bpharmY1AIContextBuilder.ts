/**
 * B.PHARM YEAR 1 AI CONTEXT BUILDER
 * 
 * Builds rich, structured context for AI prompts from B.Pharm Year 1 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 * 
 * PRINCIPLE: AI receives only processed context, never raw answers.
 * This keeps AI context-aware but powerless.
 * 
 * Year 1 Focus: Orientation, normalization, gentle awareness building
 */

import { BPharmY1Analytics, BPharmY1Signals, InsightCard } from '../analytics/bpharm-y1-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BPharmY1AIContext {
  degree: string;
  year: number;
  
  // Top 8-10 dominant signals (from insight cards)
  dominant_signals: Array<{
    signal_id: string;
    signal_name: string;
    score: number;
    band: 'low' | 'moderate' | 'high';
  }>;
  
  // Next 6-8 secondary signals
  secondary_signals: Array<{
    signal_id: string;
    signal_name: string;
    score: number;
    band: 'low' | 'moderate' | 'high';
  }>;
  
  // Subject affinity (early indicators)
  subject_affinity: {
    pharmacology: 'high' | 'medium' | 'low';
    pharmaceutics: 'high' | 'medium' | 'low';
    chemistry: 'high' | 'medium' | 'low';
    pharmacognosy: 'high' | 'medium' | 'low';
  };
  
  lab_orientation: 'high' | 'moderate' | 'low';
  
  // Learning style indicators
  learning_style: {
    visual: number;
    practical: number;
    theoretical: number;
    explanatory: number;
  };
  
  // Adjustment state (Year 1 specific)
  adjustment_state: 'high' | 'medium' | 'low';
  routine_stability: 'high' | 'medium' | 'low';
  
  // Social & identity indicators
  social_comfort: 'high' | 'moderate' | 'low';
  communication_comfort: 'high' | 'moderate' | 'low';
  campus_engagement: 'high' | 'moderate' | 'low';
  
  // Financial awareness (light for Year 1)
  financial_awareness: 'low' | 'medium';
  
  // Psychology flags (light for Year 1 - orientation-focused)
  psychology_flags: Array<
    'adjustment_stress' | 
    'comparison_sensitivity' |
    'curiosity' |
    'uncertainty'
  >;
  
  // Clarity & exploration (Year 1 specific)
  clarity_stage: 'discovering' | 'finding_direction' | 'needs_exposure' | 'okay_not_knowing';
  confidence_score: number; // 0.0 - 1.0
  
  // Insight card summaries (for AI reference)
  insight_cards: Array<{
    card_id: string;
    band: 'low' | 'moderate' | 'high';
    description: string;
  }>;
  
  // Selected stimulation (for context)
  selected_stimulation: {
    stimulation_id: string;
    stimulation_name: string;
  };
  
  // Logic version
  logic_version: string;
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function scoreToBandLabel(score: number): 'low' | 'moderate' | 'high' {
  if (score < 0.33) return 'low';
  if (score < 0.67) return 'moderate';
  return 'high';
}

function getSubjectAffinityLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.6) return 'high';
  if (score >= 0.3) return 'medium';
  return 'low';
}

function getAdjustmentState(
  adjustmentScore: number,
  emotionalLoad: number
): 'high' | 'medium' | 'low' {
  const combined = adjustmentScore - emotionalLoad * 0.3;
  if (combined >= 0.6) return 'high';
  if (combined >= 0.3) return 'medium';
  return 'low';
}

function getRoutineStability(routineHigh: number, routineMedium: number): 'high' | 'medium' | 'low' {
  const total = routineHigh + routineMedium * 0.5;
  if (total >= 0.6) return 'high';
  if (total >= 0.3) return 'medium';
  return 'low';
}

function getFinancialAwareness(
  notConcern: number,
  awareNotStressed: number,
  worry: number,
  familyReminds: number
): 'low' | 'medium' {
  if (notConcern > 0.5) return 'low';
  if (awareNotStressed > 0.3 || worry > 0.3 || familyReminds > 0.3) return 'medium';
  return 'low';
}

function extractPsychologyFlags(signals: BPharmY1Signals): Array<'adjustment_stress' | 'comparison_sensitivity' | 'curiosity' | 'uncertainty'> {
  const flags: Array<'adjustment_stress' | 'comparison_sensitivity' | 'curiosity' | 'uncertainty'> = [];
  
  // Adjustment stress
  if ((signals.bpharm_y1_emotional_load_high || 0) > 0.5 || (signals.bpharm_y1_adjustment_comfort_low || 0) > 0.5) {
    flags.push('adjustment_stress');
  }
  
  // Comparison sensitivity
  if ((signals.bpharm_y1_comparison_sensitivity_negative || 0) > 0.5) {
    flags.push('comparison_sensitivity');
  }
  
  // Curiosity
  if ((signals.bpharm_y1_future_emotion_curious || 0) > 0.5 || (signals.bpharm_y1_subject_exploration_open || 0) > 0.5) {
    flags.push('curiosity');
  }
  
  // Uncertainty
  if ((signals.bpharm_y1_degree_relationship_confusing || 0) > 0.5 || 
      (signals.bpharm_y1_clarity_stage_discovering || 0) > 0.5 ||
      (signals.bpharm_y1_future_emotion_anxious || 0) > 0.5) {
    flags.push('uncertainty');
  }
  
  return flags;
}

function getClarityStage(signals: BPharmY1Signals): 'discovering' | 'finding_direction' | 'needs_exposure' | 'okay_not_knowing' {
  const discovering = signals.bpharm_y1_clarity_stage_discovering || 0;
  const findingDirection = signals.bpharm_y1_clarity_stage_finding_direction || 0;
  const needsExposure = signals.bpharm_y1_clarity_stage_needs_exposure || 0;
  const okayNotKnowing = signals.bpharm_y1_clarity_stage_okay_not_knowing || 0;
  
  const max = Math.max(discovering, findingDirection, needsExposure, okayNotKnowing);
  if (max === discovering) return 'discovering';
  if (max === findingDirection) return 'finding_direction';
  if (max === needsExposure) return 'needs_exposure';
  return 'okay_not_knowing';
}

// =====================================================
// MAIN CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from Year 1 analytics and signals
 */
export function buildBPharmY1AIContext(
  analytics: BPharmY1Analytics,
  signals: BPharmY1Signals
): BPharmY1AIContext {
  // Extract dominant signals from insight cards
  const dominantSignals = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(card => ({
      signal_id: card.card_id,
      signal_name: card.card_id,
      score: card.score,
      band: card.band,
    }));
  
  // Extract secondary signals (other high-scoring signals)
  const allSignalEntries = Object.entries(signals)
    .filter(([_, value]) => value !== undefined && value > 0)
    .map(([key, value]) => ({
      signal_id: key,
      signal_name: key,
      score: value || 0,
      band: scoreToBandLabel(value || 0),
    }))
    .filter(s => !dominantSignals.some(d => d.signal_id === s.signal_id))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
  
  // Subject affinity
  const subjectAffinity = {
    pharmacology: getSubjectAffinityLevel(signals.bpharm_y1_subject_interest_pharmacology_early || 0),
    pharmaceutics: getSubjectAffinityLevel(signals.bpharm_y1_subject_interest_pharmaceutics_early || 0),
    chemistry: getSubjectAffinityLevel(signals.bpharm_y1_subject_interest_chemistry_early || 0),
    pharmacognosy: getSubjectAffinityLevel(signals.bpharm_y1_subject_interest_pharmacognosy_early || 0),
  };
  
  // Lab orientation
  const labScore = (signals.bpharm_y1_lab_comfort_level_high || 0) + 
                   (signals.bpharm_y1_lab_comfort_level_medium || 0) * 0.5;
  const labOrientation = scoreToBandLabel(labScore) as 'high' | 'moderate' | 'low';
  
  // Learning style
  const learningStyle = {
    visual: signals.bpharm_y1_learning_style_visual || 0,
    practical: signals.bpharm_y1_learning_style_practical || 0,
    theoretical: signals.bpharm_y1_learning_style_theoretical || 0,
    explanatory: signals.bpharm_y1_learning_style_explanatory || 0,
  };
  
  // Adjustment state
  const adjustmentCard = analytics.insight_cards.find(c => c.card_id === 'adjustment_settlement');
  const adjustmentState = getAdjustmentState(
    adjustmentCard?.score || 0,
    signals.bpharm_y1_emotional_load_high || 0
  );
  
  // Routine stability
  const routineStability = getRoutineStability(
    signals.bpharm_y1_routine_stability_high || 0,
    signals.bpharm_y1_routine_stability_medium || 0
  );
  
  // Social comfort
  const socialScore = (signals.bpharm_y1_social_comfort_college_high || 0) +
                      (signals.bpharm_y1_teamwork_orientation_energizing || 0) * 0.5;
  const socialComfort = scoreToBandLabel(socialScore) as 'high' | 'moderate' | 'low';
  
  // Communication comfort
  const commScore = (signals.bpharm_y1_communication_comfort_enjoy || 0) +
                    (signals.bpharm_y1_communication_comfort_conditional || 0) * 0.5;
  const communicationComfort = scoreToBandLabel(commScore) as 'high' | 'moderate' | 'low';
  
  // Campus engagement
  const engagementScore = (signals.bpharm_y1_campus_engagement_sports || 0) +
                          (signals.bpharm_y1_campus_engagement_cultural || 0) +
                          (signals.bpharm_y1_campus_engagement_nss || 0) +
                          (signals.bpharm_y1_campus_engagement_committees || 0);
  const campusEngagement = scoreToBandLabel(engagementScore / 2) as 'high' | 'moderate' | 'low';
  
  // Financial awareness
  const financialAwareness = getFinancialAwareness(
    signals.bpharm_y1_financial_awareness_not_concern || 0,
    signals.bpharm_y1_financial_awareness_aware_not_stressed || 0,
    signals.bpharm_y1_financial_awareness_worry_sometimes || 0,
    signals.bpharm_y1_financial_awareness_family_reminds || 0
  );
  
  // Psychology flags
  const psychologyFlags = extractPsychologyFlags(signals);
  
  // Clarity stage
  const clarityStage = getClarityStage(signals);
  
  // Confidence score (average of insight card scores)
  const confidenceScore = analytics.insight_cards.reduce((sum, card) => sum + card.score, 0) / analytics.insight_cards.length;
  
  return {
    degree: 'B.Pharm',
    year: 1,
    dominant_signals: dominantSignals,
    secondary_signals: allSignalEntries,
    subject_affinity: subjectAffinity,
    lab_orientation: labOrientation,
    learning_style: learningStyle,
    adjustment_state: adjustmentState,
    routine_stability: routineStability,
    social_comfort: socialComfort,
    communication_comfort: communicationComfort,
    campus_engagement: campusEngagement,
    financial_awareness: financialAwareness,
    psychology_flags: psychologyFlags,
    clarity_stage: clarityStage,
    confidence_score: confidenceScore,
    insight_cards: analytics.insight_cards.map(card => ({
      card_id: card.card_id,
      band: card.band,
      description: card.description,
    })),
    selected_stimulation: {
      stimulation_id: analytics.selected_stimulation?.stimulation_id || '',
      stimulation_name: analytics.selected_stimulation?.stimulation_name || '',
    },
    logic_version: 'bpharm_y1_v1',
  };
}

