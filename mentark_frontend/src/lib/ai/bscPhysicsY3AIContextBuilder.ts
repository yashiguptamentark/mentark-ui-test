/**
 * B.Sc Physics Year 3 AI Context Builder
 * 
 * Builds rich, structured context for AI prompts from B.Sc Physics Year 3 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { BScPhysicsY3Analytics, BScPhysicsY3Signals, BScPhysicsY3Indices } from '../analytics/bsc-physics-y3-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScPhysicsY3AIContext {
  // Profile data for personalization
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  };

  decision_profile: {
    specialization_clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
    competitive_readiness_band: 'ready' | 'building' | 'not_ready';
    financial_feasibility_band: 'feasible' | 'challenging' | 'not_feasible';
    career_commitment_band: 'very_committed' | 'committed' | 'exploring' | 'low_commitment';
    application_readiness_band: 'ready' | 'building' | 'not_ready';
    decision_confidence_band: 'high' | 'medium' | 'low';
  };
  path_readiness: {
    jam_gate_readiness: 'ready' | 'building' | 'not_ready';
    jam_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    gate_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    portfolio_strength: 'strong' | 'moderate' | 'weak';
    skill_gaps: string[];
  };
  financial_reality: {
    pg_financial_feasibility: 'feasible' | 'challenging' | 'not_feasible';
    loan_impact: 'none' | 'low' | 'medium' | 'high';
    income_urgency_level: 'very_high' | 'high' | 'medium' | 'low';
    family_support_level: 'high' | 'medium' | 'low' | 'none';
    risk_tolerance: 'high' | 'medium' | 'low';
  };
  commitment_clarity: {
    research_vs_industry_band: 'research' | 'research_leaning' | 'industry_leaning' | 'industry' | 'unclear';
    physics_identity_strength: 'strong' | 'moderate' | 'weak';
    pivot_openness: 'high' | 'medium' | 'low';
    long_term_vision: 'research' | 'industry_rd' | 'tech' | 'teaching' | 'business' | 'unclear';
  };
  decision_anxiety: {
    clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
    primary_worries: string[];
    time_pressure_level: 'low' | 'medium' | 'high' | 'very_high';
    decision_paralysis_level: 'low' | 'medium' | 'high';
    support_system_strength: 'strong' | 'medium' | 'weak';
  };
  recommended_paths: Array<{
    path_id: string;
    path_name: string;
    fit_score: number;
    feasibility_score: number;
    confidence: 'high' | 'medium' | 'low';
  }>;
  year_context: {
    year: 3;
    emphasis: 'Decision & Commitment Analytics';
    key_question: 'What am I? What do I want? What can I do?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getBandFromScore(score: number, thresholds: { high: number; medium: number }): 'high' | 'medium' | 'low' {
  if (score >= thresholds.high) return 'high';
  if (score >= thresholds.medium) return 'medium';
  return 'low';
}

// =====================================================
// MAIN CONTEXT BUILDER
// =====================================================

/**
 * Build AI context for B.Sc Physics Year 3 analytics
 */
export function buildBScPhysicsY3AIContext(
  analytics: BScPhysicsY3Analytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScPhysicsY3AIContext {
  const { indices, signals, recommended_paths } = analytics;

  // Decision Profile
  const decision_profile = {
    specialization_clarity_band: indices.specialization_clarity_band,
    competitive_readiness_band: indices.competitive_readiness_band,
    financial_feasibility_band: indices.financial_feasibility_band,
    career_commitment_band: indices.career_commitment_band,
    application_readiness_band: indices.application_readiness_band,
    decision_confidence_band: indices.decision_confidence_band,
  };

  // Path Readiness
  const path_readiness = {
    jam_gate_readiness: indices.jam_gate_readiness.overall_readiness,
    jam_confidence_tier: indices.jam_gate_readiness.jam_confidence_tier,
    gate_confidence_tier: indices.jam_gate_readiness.gate_confidence_tier,
    portfolio_strength: indices.application_portfolio.portfolio_band,
    skill_gaps: indices.application_portfolio.skill_gaps,
  };

  // Financial Reality
  const financial_reality = {
    pg_financial_feasibility: indices.financial_feasibility_analysis.pg_financial_feasibility,
    loan_impact: indices.financial_feasibility_analysis.loan_impact,
    income_urgency_level: indices.financial_feasibility_analysis.income_urgency_level,
    family_support_level: indices.financial_feasibility_analysis.family_support_level,
    risk_tolerance: indices.financial_feasibility_analysis.risk_tolerance,
  };

  // Commitment Clarity
  const physics_identity_strength: 'strong' | 'moderate' | 'weak' =
    signals.physics_identity_pride_high > 0.5 ? 'strong' :
    signals.physics_identity_pride_medium > 0.5 ? 'moderate' : 'weak';

  const pivot_openness: 'high' | 'medium' | 'low' =
    (signals.pivot_data_science_openness + signals.pivot_tech_openness +
      signals.pivot_finance_openness + signals.pivot_business_openness) > 1.0 ? 'high' :
    (signals.pivot_data_science_openness + signals.pivot_tech_openness +
      signals.pivot_finance_openness + signals.pivot_business_openness) > 0.5 ? 'medium' : 'low';

  const long_term_vision: 'research' | 'industry_rd' | 'tech' | 'teaching' | 'business' | 'unclear' =
    signals.vision_research > 0.5 ? 'research' :
    signals.vision_industry_rd > 0.5 ? 'industry_rd' :
    signals.vision_tech > 0.5 ? 'tech' :
    signals.vision_teaching > 0.5 ? 'teaching' :
    signals.vision_business > 0.5 ? 'business' : 'unclear';

  const commitment_clarity = {
    research_vs_industry_band: indices.research_vs_industry_band,
    physics_identity_strength,
    pivot_openness,
    long_term_vision,
  };

  // Decision Anxiety
  const decision_anxiety = {
    clarity_band: indices.decision_clarity_analysis.clarity_band,
    primary_worries: indices.decision_clarity_analysis.primary_worries,
    time_pressure_level: indices.decision_clarity_analysis.time_pressure_level,
    decision_paralysis_level: indices.decision_clarity_analysis.decision_paralysis_level,
    support_system_strength: indices.decision_clarity_analysis.support_system_strength,
  };

  // Year Context
  const year_context = {
    year: 3 as const,
    emphasis: 'Decision & Commitment Analytics' as const,
    key_question: 'What am I? What do I want? What can I do?' as const,
  };

  return {
    // Profile data for personalization
    profile,
    decision_profile,
    path_readiness,
    financial_reality,
    commitment_clarity,
    decision_anxiety,
    recommended_paths,
    year_context,
    confidence_score: analytics.confidence_score,
  };
}

