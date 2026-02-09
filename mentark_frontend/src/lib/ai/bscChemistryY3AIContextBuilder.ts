/**
 * B.Sc Chemistry Year 3 AI Context Builder
 * Structures analytics data for AI model consumption
 * Year 3 Focus: Decision Clarity, Financial Reality, Competitive Readiness
 */

import type {
  BScChemistryY3Analytics,
  BScChemistryY3Signals,
  BScChemistryY3Indices,
} from "../analytics/bsc-chemistry-y3-analytics";

export interface BScChemistryY3AIContext {
  year: number;
  degree: string;

  // Profile data for personalization
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  };

  specialization_profile: {
    organic: number;
    inorganic: number;
    physical: number;
    analytical: number;
    industrial: number;
    computational: number;
    green: number;
    clarity_band: string;
    dominant_specialization: string;
  };

  competitive_exam_readiness: {
    gate_readiness_score: number;
    csir_readiness_score: number;
    overall_readiness: string;
    gate_confidence_tier: string;
    csir_confidence_tier: string;
    prep_status: string;
  };

  financial_feasibility: {
    score: number;
    band: string;
    pg_financial_feasibility: string;
    loan_impact: string;
    income_urgency_level: string;
    family_support_level: string;
    risk_tolerance: string;
  };

  career_commitment: {
    score: number;
    band: string;
    commitment_level: string;
    chemistry_identity_strength: string;
    pivot_openness: string[];
    vision_clarity: string;
  };

  application_readiness: {
    score: number;
    band: string;
    portfolio_strength: string;
    coding_proficiency: string;
    research_experience: boolean;
    internship_experience: boolean;
    skill_gaps: string[];
  };

  research_vs_industry: {
    clarity_score: number;
    band: string;
    research_interest_level: string;
    industry_interest_level: string;
    phd_interest: string;
    work_env_preference: string;
  };

  geographic_mobility: {
    score: number;
    mobility_level: string;
    metro_necessity: string;
    preferred_cities: string[];
    location_constraints: string;
  };

  decision_clarity: {
    clarity_score: number;
    clarity_band: string;
    primary_worries: string[];
    time_pressure_level: string;
    decision_paralysis_level: string;
    support_system_strength: string;
  };

  signals: {
    financial_pressure: number;
    family_expectations: string;
    exam_stress_level: number;
    pivot_consideration_active: boolean;
    chemistry_commitment_strong: boolean;
    comparison_anxiety: number;
  };

  confidence_score: number;
}

/**
 * Get dominant specialization from scores
 */
function getDominantSpecialization(signals: BScChemistryY3Signals): string {
  const scores = {
    organic: signals.organic_specialization_interest || 0,
    inorganic: signals.inorganic_specialization_interest || 0,
    physical: signals.physical_specialization_interest || 0,
    analytical: signals.analytical_specialization_interest || 0,
    industrial: signals.industrial_chemistry_interest || 0,
    computational: signals.computational_chemistry_interest || 0,
    green: signals.green_chemistry_interest || 0,
  };

  const maxScore = Math.max(...Object.values(scores));
  const dominant = Object.entries(scores).find(([_, score]) => score === maxScore)?.[0] || 'balanced';
  
  return dominant.charAt(0).toUpperCase() + dominant.slice(1);
}

/**
 * Get pivot openness list
 */
function getPivotOpenness(signals: BScChemistryY3Signals): string[] {
  const pivots: string[] = [];
  if ((signals.pivot_data_science_openness || 0) > 0.3) pivots.push('data_science');
  if ((signals.pivot_tech_openness || 0) > 0.3) pivots.push('tech');
  if ((signals.pivot_pharma_industry_openness || 0) > 0.3) pivots.push('pharma');
  if ((signals.pivot_teaching_openness || 0) > 0.3) pivots.push('teaching');
  if ((signals.pivot_mba_openness || 0) > 0.3) pivots.push('mba');
  return pivots;
}

/**
 * Get preferred cities from signals
 */
function getPreferredCities(signals: BScChemistryY3Signals): string[] {
  const cities: string[] = [];
  if ((signals.city_preference_mumbai || 0) > 0.3) cities.push('Mumbai');
  if ((signals.city_preference_delhi || 0) > 0.3) cities.push('Delhi');
  if ((signals.city_preference_bangalore || 0) > 0.3) cities.push('Bangalore');
  if ((signals.city_preference_hyderabad || 0) > 0.3) cities.push('Hyderabad');
  if ((signals.city_preference_pune || 0) > 0.3) cities.push('Pune');
  if ((signals.city_preference_chennai || 0) > 0.3) cities.push('Chennai');
  if ((signals.city_preference_kolkata || 0) > 0.3) cities.push('Kolkata');
  if ((signals.city_preference_flexible || 0) > 0.5) cities.push('Flexible');
  return cities.length > 0 ? cities : ['Flexible'];
}

/**
 * Get family expectations string
 */
function getFamilyExpectations(signals: BScChemistryY3Signals): string {
  if ((signals.family_pressure_high || 0) > 0.5) return 'high_pressure';
  if ((signals.family_pressure_medium || 0) > 0.5) return 'moderate_expectations';
  return 'supportive';
}

/**
 * Build AI Context from Analytics
 */
export function buildBScChemistryY3AIContext(
  analytics: BScChemistryY3Analytics,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScChemistryY3AIContext {
  const { indices, signals } = analytics;

  return {
    year: 3,
    degree: "B.Sc Chemistry",
    
    // Profile data for personalization
    profile,

    specialization_profile: {
      organic: (signals.organic_specialization_interest || 0) * 100,
      inorganic: (signals.inorganic_specialization_interest || 0) * 100,
      physical: (signals.physical_specialization_interest || 0) * 100,
      analytical: (signals.analytical_specialization_interest || 0) * 100,
      industrial: (signals.industrial_chemistry_interest || 0) * 100,
      computational: (signals.computational_chemistry_interest || 0) * 100,
      green: (signals.green_chemistry_interest || 0) * 100,
      clarity_band: indices.specialization_clarity_band,
      dominant_specialization: getDominantSpecialization(signals),
    },

    competitive_exam_readiness: {
      gate_readiness_score: indices.gate_csir_readiness.gate_readiness_score,
      csir_readiness_score: indices.gate_csir_readiness.csir_readiness_score,
      overall_readiness: indices.gate_csir_readiness.overall_readiness,
      gate_confidence_tier: indices.gate_csir_readiness.gate_confidence_tier,
      csir_confidence_tier: indices.gate_csir_readiness.csir_confidence_tier,
      prep_status: indices.competitive_readiness_band,
    },

    financial_feasibility: {
      score: indices.financial_feasibility_score,
      band: indices.financial_feasibility_band,
      pg_financial_feasibility: indices.financial_feasibility_analysis.pg_financial_feasibility,
      loan_impact: indices.financial_feasibility_analysis.loan_impact,
      income_urgency_level: indices.financial_feasibility_analysis.income_urgency_level,
      family_support_level: indices.financial_feasibility_analysis.family_support_level,
      risk_tolerance: indices.financial_feasibility_analysis.risk_tolerance,
    },

    career_commitment: {
      score: indices.career_commitment_score,
      band: indices.career_commitment_band,
      commitment_level: indices.career_commitment_band,
      chemistry_identity_strength: (signals.chemistry_identity_pride_high || 0) > 0.5 ? 'strong' :
        (signals.chemistry_identity_pride_medium || 0) > 0.5 ? 'moderate' : 'weak',
      pivot_openness: getPivotOpenness(signals),
      vision_clarity: (signals.vision_unclear || 0) > 0.5 ? 'unclear' : 'clear',
    },

    application_readiness: {
      score: indices.application_readiness_score,
      band: indices.application_readiness_band,
      portfolio_strength: indices.application_portfolio.portfolio_band,
      coding_proficiency: (signals.coding_proficiency_high || 0) > 0.5 ? 'high' :
        (signals.coding_proficiency_medium || 0) > 0.5 ? 'medium' :
        (signals.coding_proficiency_low || 0) > 0.5 ? 'low' : 'none',
      research_experience: (signals.research_experience_yes || 0) > 0.5,
      internship_experience: (signals.internship_experience_yes || 0) > 0.5,
      skill_gaps: indices.application_portfolio.skill_gaps,
    },

    research_vs_industry: {
      clarity_score: indices.research_vs_industry_clarity,
      band: indices.research_vs_industry_band,
      research_interest_level: (signals.research_interest_very_high || 0) > 0.5 ? 'very_high' :
        (signals.research_interest_high || 0) > 0.5 ? 'high' :
        (signals.research_interest_medium || 0) > 0.5 ? 'medium' : 'low',
      industry_interest_level: (signals.industry_interest_very_high || 0) > 0.5 ? 'very_high' :
        (signals.industry_interest_high || 0) > 0.5 ? 'high' :
        (signals.industry_interest_medium || 0) > 0.5 ? 'medium' : 'low',
      phd_interest: (signals.phd_interest_very_high || 0) > 0.5 ? 'very_high' :
        (signals.phd_interest_conditional || 0) > 0.5 ? 'conditional' :
        (signals.phd_interest_uncertain || 0) > 0.5 ? 'uncertain' : 'low',
      work_env_preference: (signals.work_env_academic || 0) > 0.5 ? 'academic' :
        (signals.work_env_industry_rd || 0) > 0.5 ? 'industry_rd' :
        (signals.work_env_pharma || 0) > 0.5 ? 'pharma' :
        (signals.work_env_teaching || 0) > 0.5 ? 'teaching' : 'unclear',
    },

    geographic_mobility: {
      score: indices.geographic_flexibility_score,
      mobility_level: indices.geographic_flexibility_score >= 70 ? 'very_high' :
        indices.geographic_flexibility_score >= 40 ? 'medium' : 'low',
      metro_necessity: (signals.metro_necessity_high || 0) > 0.5 ? 'high' :
        (signals.metro_necessity_medium || 0) > 0.5 ? 'medium' : 'low',
      preferred_cities: getPreferredCities(signals),
      location_constraints: (signals.location_constraint_high || 0) > 0.5 ? 'high' :
        (signals.location_constraint_low || 0) > 0.5 ? 'low' : 'none',
    },

    decision_clarity: {
      clarity_score: indices.decision_clarity_analysis.clarity_score,
      clarity_band: indices.decision_clarity_analysis.clarity_band,
      primary_worries: indices.decision_clarity_analysis.primary_worries,
      time_pressure_level: indices.decision_clarity_analysis.time_pressure_level,
      decision_paralysis_level: indices.decision_clarity_analysis.decision_paralysis_level,
      support_system_strength: indices.decision_clarity_analysis.support_system_strength,
    },

    signals: {
      financial_pressure: (signals.income_urgency_very_high || 0) + (signals.income_urgency_high || 0) * 0.7,
      family_expectations: getFamilyExpectations(signals),
      exam_stress_level: (signals.exam_prep_overwhelming || 0) + (signals.exam_prep_challenging || 0) * 0.5,
      pivot_consideration_active: (signals.pivot_data_science_openness || 0) > 0.3 ||
        (signals.pivot_tech_openness || 0) > 0.3 ||
        (signals.pivot_pharma_industry_openness || 0) > 0.3,
      chemistry_commitment_strong: (signals.chemistry_commitment_very_high || 0) > 0.5 ||
        (signals.chemistry_commitment_high || 0) > 0.5,
      comparison_anxiety: signals.comparison_anxiety_chemistry || 0,
    },

    confidence_score: analytics.confidence_score,
  };
}




