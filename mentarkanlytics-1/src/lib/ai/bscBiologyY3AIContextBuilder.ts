/**
 * B.Sc Biology Year 3 AI Context Builder
 * 
 * Builds rich context for AI prompts based on Biology Y3 analytics.
 * Mirrors BBA Y3 structure with Biology-specific specializations and paths.
 */

import { BScBiologyY3Analytics, BScBiologyY3Signals } from '../analytics/bsc-biology-y3-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBiologyY3AIContext {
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
    clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
    specialization_affinity: string[]; // molecular, genetics, ecology, etc.
    subject_fatigue: number; // 0-1
    biology_commitment_level: 'very_committed' | 'committed' | 'exploring' | 'low_commitment';
  };
  competitive_readiness: {
    gate_readiness_band: 'ready' | 'building' | 'not_ready';
    csir_readiness_band: 'ready' | 'building' | 'not_ready';
    exam_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    overall_readiness: 'ready' | 'building' | 'not_ready';
  };
  financial_profile: {
    feasibility_band: 'feasible' | 'challenging' | 'not_feasible';
    income_urgency: 'very_high' | 'high' | 'medium' | 'low';
    family_support: 'high' | 'medium' | 'low' | 'none';
    loan_impact: 'none' | 'low' | 'medium' | 'high';
    risk_tolerance: 'high' | 'medium' | 'low';
  };
  career_alignment: {
    research_vs_industry: 'research' | 'research_leaning' | 'industry_leaning' | 'industry' | 'unclear';
    commitment_level: 'very_committed' | 'committed' | 'exploring' | 'low_commitment';
    pivot_openness: string[]; // data_science, tech, pharma, teaching
    vision_clarity: {
      research: number;
      industry_rd: number;
      pharma: number;
      teaching: number;
      unclear: number;
    };
  };
  application_readiness: {
    portfolio_band: 'strong' | 'moderate' | 'weak';
    skill_gaps: string[];
    project_types: string[];
    coding_proficiency: 'high' | 'medium' | 'low' | 'none';
    research_experience: 'yes' | 'medium' | 'none';
    internship_experience: 'yes' | 'attempted' | 'planned' | 'none';
  };
  geographic_mobility: {
    mobility_level: 'very_high' | 'high' | 'medium' | 'low';
    location_constraints: 'none' | 'low' | 'high';
  };
  decision_clarity: {
    clarity_score: number; // 0-100
    clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
    primary_worries: string[];
    support_system_strength: 'strong' | 'medium' | 'weak';
  };
  year_context: {
    year: 3;
    emphasis: 'Decision Clarity & Feasibility Analytics';
    key_question: 'What path is both aligned and feasible for me?';
  };
  confidence_score: number; // 0-1, overall confidence
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getBand(score: number): 'very_clear' | 'somewhat_clear' | 'unclear' | 'ready' | 'building' | 'not_ready' | 'feasible' | 'challenging' | 'not_feasible' {
  if (score >= 70) return 'very_clear' as any;
  if (score >= 40) return 'somewhat_clear' as any;
  return 'unclear' as any;
}

function getReadinessBand(score: number): 'ready' | 'building' | 'not_ready' {
  if (score >= 60) return 'ready';
  if (score >= 30) return 'building';
  return 'not_ready';
}

function getFeasibilityBand(score: number): 'feasible' | 'challenging' | 'not_feasible' {
  if (score >= 60) return 'feasible';
  if (score >= 40) return 'challenging';
  return 'not_feasible';
}

function extractSpecializationAffinity(signals: BScBiologyY3Signals): string[] {
  const affinities: string[] = [];
  if (signals.molecular_biology_specialization_interest > 0.3) affinities.push('molecular_biology');
  if (signals.genetics_specialization_interest > 0.3) affinities.push('genetics');
  if (signals.ecology_specialization_interest > 0.3) affinities.push('ecology');
  if (signals.microbiology_specialization_interest > 0.3) affinities.push('microbiology');
  if (signals.bioinformatics_tool_proficiency > 0.3) affinities.push('bioinformatics');
  return affinities.length > 0 ? affinities : ['general_biology'];
}

function extractPivotOpenness(signals: BScBiologyY3Signals): string[] {
  const pivots: string[] = [];
  if (signals.pivot_data_science_openness > 0.3) pivots.push('data_science');
  if (signals.pivot_tech_openness > 0.3) pivots.push('tech');
  if (signals.pivot_pharma_industry_openness > 0.3) pivots.push('pharma');
  if (signals.pivot_teaching_openness > 0.3) pivots.push('teaching');
  return pivots;
}

// =====================================================
// MAIN CONTEXT BUILDER
// =====================================================

/**
 * Build rich context for Biology Y3 AI prompts
 */
export function buildBScBiologyY3AIContext(
  analytics: BScBiologyY3Analytics,
  signals: BScBiologyY3Signals,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScBiologyY3AIContext {
  const indices = analytics.indices;
  const gateCsir = indices.gate_csir_readiness;
  const financial = indices.financial_feasibility_analysis;
  const portfolio = indices.application_portfolio;
  const decision = indices.decision_clarity_analysis;

  // Determine exam confidence tier
  const examConfidenceTier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    gateCsir.gate_confidence_tier === 'top_tier' || gateCsir.csir_confidence_tier === 'top_tier' ? 'top_tier' :
    gateCsir.gate_confidence_tier === 'high' || gateCsir.csir_confidence_tier === 'high' ? 'high' :
    gateCsir.gate_confidence_tier === 'medium' || gateCsir.csir_confidence_tier === 'medium' ? 'medium' :
    gateCsir.gate_confidence_tier === 'low' || gateCsir.csir_confidence_tier === 'low' ? 'low' : 'uncertain';

  // Determine coding proficiency
  const codingProficiency: 'high' | 'medium' | 'low' | 'none' =
    signals.coding_proficiency_high > 0.5 ? 'high' :
    signals.coding_proficiency_medium > 0.5 ? 'medium' :
    signals.coding_proficiency_low > 0.5 ? 'low' : 'none';

  // Determine research experience
  const researchExperience: 'yes' | 'medium' | 'none' =
    signals.research_experience_yes > 0.5 ? 'yes' :
    signals.research_exposure_medium > 0.5 ? 'medium' : 'none';

  // Determine internship experience
  const internshipExperience: 'yes' | 'attempted' | 'planned' | 'none' =
    signals.internship_experience_yes > 0.5 ? 'yes' :
    signals.internship_attempted > 0.5 ? 'attempted' :
    signals.internship_planned > 0.5 ? 'planned' : 'none';

  // Determine mobility level
  const mobilityLevel: 'very_high' | 'high' | 'medium' | 'low' =
    signals.mobility_very_high > 0.5 ? 'very_high' :
    signals.mobility_high > 0.5 ? 'high' :
    signals.mobility_medium > 0.5 ? 'medium' : 'low';

  return {
    // Profile data for personalization
    profile,
    specialization_profile: {
      clarity_band: indices.specialization_clarity_band,
      specialization_affinity: extractSpecializationAffinity(signals),
      subject_fatigue: signals.subject_fatigue,
      biology_commitment_level: indices.career_commitment_band,
    },
    competitive_readiness: {
      gate_readiness_band: getReadinessBand(gateCsir.gate_readiness_score),
      csir_readiness_band: getReadinessBand(gateCsir.csir_readiness_score),
      exam_confidence_tier: examConfidenceTier,
      overall_readiness: gateCsir.overall_readiness,
    },
    financial_profile: {
      feasibility_band: financial.pg_financial_feasibility,
      income_urgency: financial.income_urgency_level,
      family_support: financial.family_support_level,
      loan_impact: financial.loan_impact,
      risk_tolerance: financial.risk_tolerance,
    },
    career_alignment: {
      research_vs_industry: indices.research_vs_industry_band,
      commitment_level: indices.career_commitment_band,
      pivot_openness: extractPivotOpenness(signals),
      vision_clarity: {
        research: signals.vision_research,
        industry_rd: signals.vision_industry_rd,
        pharma: signals.vision_pharma,
        teaching: signals.vision_teaching,
        unclear: signals.vision_unclear,
      },
    },
    application_readiness: {
      portfolio_band: portfolio.portfolio_band,
      skill_gaps: portfolio.skill_gaps,
      project_types: portfolio.project_types,
      coding_proficiency: codingProficiency,
      research_experience: researchExperience,
      internship_experience: internshipExperience,
    },
    geographic_mobility: {
      mobility_level: mobilityLevel,
      location_constraints: signals.location_constraint_none > 0.5 ? 'none' :
        signals.location_constraint_low > 0.5 ? 'low' : 'high',
    },
    decision_clarity: {
      clarity_score: decision.clarity_score,
      clarity_band: decision.clarity_band,
      primary_worries: decision.primary_worries,
      support_system_strength: decision.support_system_strength,
    },
    year_context: {
      year: 3,
      emphasis: 'Decision Clarity & Feasibility Analytics',
      key_question: 'What path is both aligned and feasible for me?',
    },
    confidence_score: (
      indices.decision_confidence_score * 0.3 +
      indices.specialization_clarity_score * 0.2 +
      indices.competitive_readiness_score * 0.2 +
      indices.application_readiness_score * 0.15 +
      indices.financial_feasibility_score * 0.15
    ) / 100,
  };
}






