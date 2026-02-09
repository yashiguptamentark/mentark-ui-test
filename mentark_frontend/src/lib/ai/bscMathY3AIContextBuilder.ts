/**
 * B.Sc Mathematics Year 3 AI Context Builder
 * 
 * Builds rich, structured context for AI prompts from B.Sc Mathematics Year 3 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { BScMathY3Analytics, BScMathY3Signals, BScMathY3Indices } from '../analytics/bsc-math-y3-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScMathY3AIContext {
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
    jam_net_readiness: 'ready' | 'building' | 'not_ready';
    jam_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    net_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    portfolio_strength: 'strong' | 'moderate' | 'weak';
    skill_gaps: string[];
    msc_readiness_score: number;
    phd_readiness_score: number;
    industry_readiness_score: number;
    teaching_readiness_score: number;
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
    math_identity_strength: 'strong' | 'moderate' | 'weak';
    pivot_openness: 'high' | 'medium' | 'low';
    long_term_vision: 'research' | 'industry' | 'teaching' | 'tech' | 'unclear';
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
 * Build AI context for B.Sc Mathematics Year 3 analytics
 */
export function buildBScMathY3AIContext(
  analytics: BScMathY3Analytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScMathY3AIContext {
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
    jam_net_readiness: indices.jam_net_readiness.overall_readiness,
    jam_confidence_tier: indices.jam_net_readiness.jam_confidence_tier,
    net_confidence_tier: indices.jam_net_readiness.net_confidence_tier,
    portfolio_strength: indices.application_portfolio.portfolio_band,
    skill_gaps: indices.application_portfolio.skill_gaps,
    msc_readiness_score: indices.path_readiness.msc_readiness_score,
    phd_readiness_score: indices.path_readiness.phd_readiness_score,
    industry_readiness_score: indices.path_readiness.industry_readiness_score,
    teaching_readiness_score: indices.path_readiness.teaching_readiness_score,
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
  const math_identity_strength: 'strong' | 'moderate' | 'weak' =
    signals.math_identity_pride_high > 0.5 ? 'strong' :
    signals.math_identity_pride_medium > 0.5 ? 'moderate' : 'weak';

  const pivot_openness: 'high' | 'medium' | 'low' =
    (signals.pivot_data_science_openness + signals.pivot_tech_openness +
      signals.pivot_finance_openness + signals.pivot_teaching_openness) > 1.0 ? 'high' :
    (signals.pivot_data_science_openness + signals.pivot_tech_openness +
      signals.pivot_finance_openness + signals.pivot_teaching_openness) > 0.5 ? 'medium' : 'low';

  const long_term_vision: 'research' | 'industry' | 'teaching' | 'tech' | 'unclear' =
    signals.vision_research > 0.5 ? 'research' :
    signals.vision_industry > 0.5 ? 'industry' :
    signals.vision_teaching > 0.5 ? 'teaching' :
    signals.vision_tech > 0.5 ? 'tech' :
    signals.vision_unclear > 0.5 ? 'unclear' : 'unclear';

  const commitment_clarity = {
    research_vs_industry_band: indices.research_vs_industry_band,
    math_identity_strength,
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
    recommended_paths: recommended_paths.map(p => ({
      path_id: p.path_id,
      path_name: p.path_name,
      fit_score: p.fit_score,
      feasibility_score: p.feasibility_score,
      confidence: p.confidence,
    })),
    year_context,
    confidence_score: analytics.confidence_score,
  };
}

/**
 * Format context for AI prompts (JSON string)
 */
export function formatBScMathY3AIContext(context: BScMathY3AIContext): string {
  return JSON.stringify(context, null, 2);
}



