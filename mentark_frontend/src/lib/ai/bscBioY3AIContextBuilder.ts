/**
 * B.Sc Biotechnology Year 3 AI Context Builder
 * 
 * Builds rich, structured context for AI prompts from B.Sc Biotechnology Year 3 analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { BScBioY3Analytics, BScBioY3Signals } from '../analytics/bsc-bio-y3-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBioY3AIContext {
  specialization_profile: {
    specialization_clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
    top_areas: Array<{ area: string; affinity: number }>;
    research_vs_industry_clarity: 'clear' | 'somewhat_clear' | 'unclear';
    phd_interest: 'strong' | 'moderate' | 'low' | 'unclear';
    biotechnology_identity: 'strong' | 'moderate' | 'weak';
  };
  competitive_exam_profile: {
    competitive_readiness_band: 'ready' | 'building' | 'not_ready';
    gate_prep_status: 'early' | 'medium' | 'late' | 'not_started';
    csir_prep_status: 'early' | 'medium' | 'late' | 'not_started';
    exam_confidence: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    mock_test_performance: 'above_average' | 'average' | 'below_average' | 'none';
  };
  financial_profile: {
    financial_feasibility_band: 'feasible' | 'challenging' | 'not_feasible';
    family_support_level: 'high' | 'medium' | 'low' | 'none';
    income_urgency: 'very_high' | 'high' | 'medium' | 'low';
    loan_comfort: 'comfortable' | 'somewhat_comfortable' | 'moderate_concern' | 'high_concern';
    risk_tolerance: 'high' | 'medium' | 'low';
  };
  career_commitment_profile: {
    career_commitment_band: 'very_committed' | 'committed' | 'exploring' | 'low_commitment';
    biotechnology_identity: 'strong' | 'moderate' | 'weak';
    pivot_openness: 'open' | 'somewhat_open' | 'resistant';
    vision_clarity: 'very_clear' | 'somewhat_clear' | 'unclear';
  };
  application_readiness_profile: {
    application_readiness_band: 'ready' | 'building' | 'not_ready';
    portfolio_strength: 'strong' | 'moderate' | 'weak';
    coding_proficiency: 'proficient' | 'basic' | 'beginner' | 'none';
    research_experience: 'deep' | 'moderate' | 'limited' | 'none';
    internship_experience: 'completed' | 'applying' | 'planning' | 'none';
    skill_gaps: string[];
  };
  research_vs_industry_profile: {
    research_vs_industry_band: 'research' | 'research_leaning' | 'industry_leaning' | 'industry' | 'unclear';
    research_interest: 'very_high' | 'high' | 'medium' | 'low';
    industry_interest: 'very_high' | 'high' | 'medium' | 'low';
    work_env_preference: 'academic' | 'industry_rd' | 'startup' | 'teaching' | 'unclear';
    phd_interest_clarity: 'strong' | 'moderate' | 'low' | 'unclear';
  };
  geographic_mobility_profile: {
    mobility_level: 'very_high' | 'high' | 'moderate' | 'low';
    metro_necessity: 'must' | 'prefer' | 'flexible';
    location_constraints: 'high' | 'moderate' | 'low';
  };
  decision_anxiety_profile: {
    decision_confidence_band: 'high' | 'medium' | 'low';
    primary_worries: string[];
    time_pressure: 'low' | 'medium' | 'high' | 'very_high';
    decision_paralysis: 'low' | 'medium' | 'high';
    support_system: 'strong' | 'medium' | 'weak';
  };
  year_context: {
    year: 3;
    emphasis: 'Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness';
    key_question: 'What am I? What do I want? What can I do?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getBand(value: number): 'low' | 'moderate' | 'high' {
  if (value < 0.33) return 'low';
  if (value < 0.67) return 'moderate';
  return 'high';
}

function getPhdInterest(value: number): 'strong' | 'moderate' | 'low' | 'unclear' {
  if (value > 0.7) return 'strong';
  if (value > 0.4) return 'moderate';
  if (value > 0.1) return 'low';
  return 'unclear';
}

function getIdentityStrength(value: number): 'strong' | 'moderate' | 'weak' {
  if (value > 0.67) return 'strong';
  if (value > 0.33) return 'moderate';
  return 'weak';
}

function getExamPrepStatus(gateEarly: number, gateMedium: number, gateLate: number): 'early' | 'medium' | 'late' | 'not_started' {
  if (gateEarly > 0.5) return 'early';
  if (gateMedium > 0.5) return 'medium';
  if (gateLate > 0.5) return 'late';
  return 'not_started';
}

function getCodingProficiency(value: number): 'proficient' | 'basic' | 'beginner' | 'none' {
  if (value > 0.7) return 'proficient';
  if (value > 0.4) return 'basic';
  if (value > 0.1) return 'beginner';
  return 'none';
}

function getResearchExperience(value: number): 'deep' | 'moderate' | 'limited' | 'none' {
  if (value > 0.7) return 'deep';
  if (value > 0.4) return 'moderate';
  if (value > 0.2) return 'limited';
  return 'none';
}

function getInternshipExperience(value: number): 'completed' | 'applying' | 'planning' | 'none' {
  if (value > 0.7) return 'completed';
  if (value > 0.5) return 'applying';
  if (value > 0.2) return 'planning';
  return 'none';
}

function getWorkEnvPreference(
  academic: number,
  industryRd: number,
  startup: number,
  teaching: number
): 'academic' | 'industry_rd' | 'startup' | 'teaching' | 'unclear' {
  const max = Math.max(academic, industryRd, startup, teaching);
  if (max < 0.3) return 'unclear';
  if (academic === max) return 'academic';
  if (industryRd === max) return 'industry_rd';
  if (startup === max) return 'startup';
  return 'teaching';
}

function getResearchInterest(value: number): 'very_high' | 'high' | 'medium' | 'low' {
  if (value > 0.8) return 'very_high';
  if (value > 0.6) return 'high';
  if (value > 0.3) return 'medium';
  return 'low';
}

function getIndustryInterest(value: number): 'very_high' | 'high' | 'medium' | 'low' {
  if (value > 0.8) return 'very_high';
  if (value > 0.6) return 'high';
  if (value > 0.3) return 'medium';
  return 'low';
}

function getPivotOpenness(value: number): 'open' | 'somewhat_open' | 'resistant' {
  if (value > 0.67) return 'open';
  if (value > 0.33) return 'somewhat_open';
  return 'resistant';
}

function getVisionClarity(value: number): 'very_clear' | 'somewhat_clear' | 'unclear' {
  if (value > 0.7) return 'very_clear';
  if (value > 0.3) return 'somewhat_clear';
  return 'unclear';
}

// =====================================================
// MAIN CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from B.Sc Biotechnology Year 3 analytics
 */
export function buildBScBioY3AIContext(
  analytics: BScBioY3Analytics,
  signals: BScBioY3Signals
): BScBioY3AIContext {
  const { indices, primary_analytics } = analytics;

  // Specialization Profile
  const specialization_profile = {
    specialization_clarity_band: indices.specialization_clarity_band,
    top_areas: primary_analytics.specialization_clarity.top_areas,
    research_vs_industry_clarity:
      signals.bsc_bio_y3_research_vs_industry_clarity > 0.7 ? 'clear' as const :
      signals.bsc_bio_y3_research_vs_industry_clarity > 0.3 ? 'somewhat_clear' as const : 'unclear' as const,
    phd_interest: getPhdInterest(signals.bsc_bio_y3_phd_interest_level),
    biotechnology_identity: getIdentityStrength(signals.bsc_bio_y3_biotechnology_identity_strength),
  };

  // Competitive Exam Profile
  const competitive_exam_profile = {
    competitive_readiness_band: indices.competitive_readiness_band,
    gate_prep_status: getExamPrepStatus(
      signals.bsc_bio_y3_gate_early_prep,
      signals.bsc_bio_y3_gate_medium_prep,
      signals.bsc_bio_y3_gate_late_prep
    ),
    csir_prep_status: getExamPrepStatus(
      signals.bsc_bio_y3_csir_early_prep,
      signals.bsc_bio_y3_csir_medium_prep,
      0
    ),
    exam_confidence: indices.gate_csir_readiness.gate_confidence_tier,
    mock_test_performance:
      signals.bsc_bio_y3_mock_test_performance > 0.67 ? 'above_average' as const :
      signals.bsc_bio_y3_mock_test_performance > 0.33 ? 'average' as const :
      signals.bsc_bio_y3_mock_test_performance > 0 ? 'below_average' as const : 'none' as const,
  };

  // Financial Profile
  const financial_profile = {
    financial_feasibility_band: indices.financial_feasibility_band,
    family_support_level: indices.financial_feasibility_analysis.family_support_level,
    income_urgency: indices.financial_feasibility_analysis.income_urgency_level,
    loan_comfort:
      indices.financial_feasibility_analysis.loan_impact === 'none' ? 'comfortable' as const :
      indices.financial_feasibility_analysis.loan_impact === 'low' ? 'somewhat_comfortable' as const :
      indices.financial_feasibility_analysis.loan_impact === 'medium' ? 'moderate_concern' as const : 'high_concern' as const,
    risk_tolerance: indices.financial_feasibility_analysis.risk_tolerance,
  };

  // Career Commitment Profile
  const career_commitment_profile = {
    career_commitment_band: indices.career_commitment_band,
    biotechnology_identity: getIdentityStrength(signals.bsc_bio_y3_biotechnology_identity_strength),
    pivot_openness: getPivotOpenness(signals.bsc_bio_y3_pivot_openness),
    vision_clarity: getVisionClarity(signals.bsc_bio_y3_long_term_vision_clarity),
  };

  // Application Readiness Profile
  const application_readiness_profile = {
    application_readiness_band: indices.application_readiness_band,
    portfolio_strength: indices.application_portfolio.portfolio_band,
    coding_proficiency: getCodingProficiency(signals.bsc_bio_y3_coding_proficiency),
    research_experience: getResearchExperience(signals.bsc_bio_y3_research_experience_depth),
    internship_experience: getInternshipExperience(signals.bsc_bio_y3_internship_experience),
    skill_gaps: indices.application_portfolio.skill_gaps,
  };

  // Research vs Industry Profile
  const research_vs_industry_profile = {
    research_vs_industry_band: indices.research_vs_industry_band,
    research_interest: getResearchInterest(signals.bsc_bio_y3_research_interest_intensity),
    industry_interest: getIndustryInterest(signals.bsc_bio_y3_industry_job_interest),
    work_env_preference: getWorkEnvPreference(
      signals.bsc_bio_y3_work_env_academic,
      signals.bsc_bio_y3_work_env_industry_rd,
      signals.bsc_bio_y3_work_env_startup,
      signals.bsc_bio_y3_work_env_teaching
    ),
    phd_interest_clarity: getPhdInterest(signals.bsc_bio_y3_phd_interest_clarity),
  };

  // Geographic Mobility Profile
  const geographic_mobility_profile = {
    mobility_level:
      signals.bsc_bio_y3_very_high_mobility > 0.7 ? 'very_high' as const :
      signals.bsc_bio_y3_high_mobility > 0.5 ? 'high' as const :
      signals.bsc_bio_y3_moderate_mobility > 0.5 ? 'moderate' as const : 'low' as const,
    metro_necessity:
      signals.bsc_bio_y3_metro_necessity > 0.7 ? 'must' as const :
      signals.bsc_bio_y3_metro_necessity > 0.4 ? 'prefer' as const : 'flexible' as const,
    location_constraints:
      signals.bsc_bio_y3_location_constraints > 0.7 ? 'high' as const :
      signals.bsc_bio_y3_location_constraints > 0.4 ? 'moderate' as const : 'low' as const,
  };

  // Decision Anxiety Profile
  const decision_anxiety_profile = {
    decision_confidence_band: indices.decision_confidence_band,
    primary_worries: indices.decision_clarity_analysis.primary_worries,
    time_pressure: indices.decision_clarity_analysis.time_pressure_level,
    decision_paralysis: indices.decision_clarity_analysis.decision_paralysis_level,
    support_system: indices.decision_clarity_analysis.support_system_strength,
  };

  // Year Context
  const year_context = {
    year: 3 as const,
    emphasis: 'Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness' as const,
    key_question: 'What am I? What do I want? What can I do?' as const,
  };

  return {
    specialization_profile,
    competitive_exam_profile,
    financial_profile,
    career_commitment_profile,
    application_readiness_profile,
    research_vs_industry_profile,
    geographic_mobility_profile,
    decision_anxiety_profile,
    year_context,
    confidence_score: analytics.confidence_score / 100, // Normalize to 0-1
  };
}








