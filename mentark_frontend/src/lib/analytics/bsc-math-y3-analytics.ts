/**
 * B.Sc Mathematics Year 3 Analytics Engine
 * Computes analytics for third-year mathematics students
 * Focus: Decision Clarity, Financial Reality, Competitive Readiness (JAM/NET), Application Readiness
 * 
 * Year 3 Framing: Decision & Commitment - "What am I? What do I want? What can I do?"
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScMathY3Signals {
  // S1: Mathematical Specialization Clarity (Q1-Q6)
  pure_math_interest: number;
  applied_math_interest: number;
  statistics_interest: number;
  computational_math_interest: number;
  finance_math_interest: number;
  mathematical_physics_interest: number;
  discrete_math_interest: number;
  differential_geometry_interest: number;
  subject_fatigue: number;
  research_drive_high: number;
  industry_application_interest: number;
  teaching_interest_y3: number;
  curiosity_without_commitment: number;
  specialization_clarity_high: number;
  specialization_clarity_medium: number;
  specialization_clarity_low: number;
  theoretical_proof_preference: number;
  computational_preference: number;
  applied_modeling_preference: number;
  statistical_analysis_preference: number;
  math_identity_strong: number;
  math_identity_moderate: number;
  math_identity_weak: number;

  // S2: Competitive Exam Readiness (Q7-Q12)
  jam_prep_early: number;
  jam_prep_medium: number;
  jam_prep_late: number;
  jam_prep_not_started: number;
  jam_not_considering: number;
  net_prep_early: number;
  net_prep_medium: number;
  net_prep_late: number;
  net_prep_not_started: number;
  net_not_considering: number;
  jam_confidence_top_tier: number;
  jam_confidence_high: number;
  jam_confidence_medium: number;
  jam_confidence_low: number;
  jam_uncertainty: number;
  net_confidence_top_tier: number;
  net_confidence_high: number;
  net_confidence_medium: number;
  net_confidence_low: number;
  net_uncertainty: number;
  exam_prep_manageable: number;
  exam_prep_challenging: number;
  exam_prep_overwhelming: number;
  exam_prep_low_priority: number;
  exam_retry_willingness: number;
  exam_flexibility: number;
  exam_to_job_pivot: number;
  exam_alternative_openness: number;

  // S3: Financial Reality & Constraints (Q13-Q18)
  pg_support_high: number;
  pg_support_medium: number;
  pg_support_low: number;
  pg_support_none: number;
  loan_burden_none: number;
  loan_burden_low: number;
  loan_burden_medium: number;
  loan_burden_high: number;
  income_urgency_very_high: number;
  income_urgency_high: number;
  income_urgency_medium: number;
  income_urgency_low: number;
  family_pressure_low: number;
  family_pressure_medium: number;
  family_pressure_high: number;
  family_pressure_very_high: number;
  comparison_resilience_high: number;
  comparison_anxiety_medium: number;
  comparison_anxiety_high: number;
  comparison_regret: number;
  financial_risk_tolerance_high: number;
  financial_risk_tolerance_medium: number;
  financial_risk_tolerance_low: number;

  // S4: Career Commitment & Identity (Q19-Q24)
  math_commitment_very_high: number;
  math_commitment_high: number;
  math_commitment_conditional: number;
  math_commitment_low: number;
  pivot_data_science_openness: number;
  pivot_tech_openness: number;
  pivot_finance_openness: number;
  pivot_teaching_openness: number;
  pivot_resistance: number;
  degree_alignment_high: number;
  degree_alignment_medium: number;
  degree_alignment_low: number;
  degree_regret: number;
  math_identity_pride_high: number;
  math_identity_pride_medium: number;
  math_identity_pride_low: number;
  vision_research: number;
  vision_industry: number;
  vision_teaching: number;
  vision_tech: number;
  vision_unclear: number;
  commitment_level_very_high: number;
  commitment_level_high: number;
  commitment_level_medium: number;
  commitment_level_low: number;

  // S5: Application Readiness (Q25-Q30)
  portfolio_strength_high: number;
  portfolio_strength_medium: number;
  portfolio_strength_low: number;
  coding_proficiency_high: number;
  coding_proficiency_medium: number;
  coding_proficiency_low: number;
  coding_proficiency_none: number;
  research_experience_yes: number;
  internship_attempted: number;
  internship_planned: number;
  internship_not_considering: number;
  skill_coding: number;
  skill_data_analysis: number;
  skill_latex: number;
  skill_teaching: number;
  skill_mathematical_software: number;
  skill_machine_learning: number;
  skill_competitive_programming: number;
  skill_building_low: number;
  application_readiness_high: number;
  application_readiness_medium: number;
  application_readiness_low: number;
  application_materials_ready: number;
  application_materials_partial: number;
  application_materials_not_started: number;
  skill_building_momentum_high: number;
  skill_building_momentum_medium: number;
  skill_building_momentum_low: number;
  portfolio_github: number;
  portfolio_research: number;
  portfolio_competitive: number;
  portfolio_modeling: number;
  portfolio_publications: number;

  // S6: Research vs Industry Clarity (Q31-Q36)
  research_interest_very_high: number;
  research_interest_high: number;
  research_interest_medium: number;
  research_interest_low: number;
  industry_interest_very_high: number;
  industry_interest_high: number;
  industry_interest_medium: number;
  industry_interest_low: number;
  phd_interest_very_high: number;
  phd_interest_conditional: number;
  phd_interest_uncertain: number;
  phd_interest_low: number;
  industry_job_interest_high: number;
  industry_job_interest_medium: number;
  industry_job_interest_low: number;
  research_vs_industry_research: number;
  research_vs_industry_research_leaning: number;
  research_vs_industry_industry_leaning: number;
  research_vs_industry_industry: number;
  research_vs_industry_unclear: number;
  work_env_academic: number;
  work_env_industry_rd: number;
  work_env_tech: number;
  work_env_teaching: number;
  work_env_unclear: number;

  // S7: Geographic & Mobility (Q37-Q40)
  mobility_very_high: number;
  mobility_high: number;
  mobility_medium: number;
  mobility_low: number;
  metro_necessity_high: number;
  metro_necessity_medium: number;
  metro_necessity_low: number;
  city_preference_mumbai: number;
  city_preference_delhi: number;
  city_preference_bangalore: number;
  city_preference_hyderabad: number;
  city_preference_pune: number;
  city_preference_chennai: number;
  city_preference_kolkata: number;
  city_preference_flexible: number;
  location_constraint_none: number;
  location_constraint_low: number;
  location_constraint_high: number;

  // S8: Pressure & Decision Anxiety (Q41-Q45)
  decision_clarity_high: number;
  decision_clarity_medium: number;
  decision_clarity_low: number;
  worry_financial: number;
  worry_career: number;
  worry_family: number;
  worry_competitiveness: number;
  worry_time: number;
  time_pressure_very_high: number;
  time_pressure_high: number;
  time_pressure_medium: number;
  time_pressure_low: number;
  decision_paralysis_high: number;
  decision_paralysis_medium: number;
  decision_paralysis_low: number;
  support_system_strong: number;
  support_system_medium: number;
  support_system_weak: number;

  // Enhanced Analytics Signals (Q46-Q50)
  msc_readiness_very_high: number;
  msc_readiness_high: number;
  msc_readiness_medium: number;
  msc_readiness_low: number;
  msc_targeting_top: number;
  msc_not_planning: number;
  phd_readiness_very_high: number;
  phd_readiness_high: number;
  phd_readiness_low: number;
  phd_not_planning: number;
  industry_readiness_very_high: number;
  industry_readiness_high: number;
  industry_readiness_medium: number;
  industry_readiness_low: number;
  industry_not_planning: number;
  teaching_readiness_very_high: number;
  teaching_readiness_high: number;
  teaching_readiness_low: number;
  teaching_not_interested: number;
  transition_readiness_very_high: number;
  transition_readiness_high: number;
  transition_readiness_medium: number;
  transition_readiness_low: number;
}

export interface BScMathY3Indices {
  // Core Indices (0-100)
  specialization_clarity_score: number;
  competitive_readiness_score: number;
  financial_feasibility_score: number;
  career_commitment_score: number;
  application_readiness_score: number;
  research_vs_industry_clarity: number;
  geographic_flexibility_score: number;
  decision_confidence_score: number;

  // Derived Bands
  specialization_clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
  competitive_readiness_band: 'ready' | 'building' | 'not_ready';
  financial_feasibility_band: 'feasible' | 'challenging' | 'not_feasible';
  career_commitment_band: 'very_committed' | 'committed' | 'exploring' | 'low_commitment';
  application_readiness_band: 'ready' | 'building' | 'not_ready';
  research_vs_industry_band: 'research' | 'research_leaning' | 'industry_leaning' | 'industry' | 'unclear';
  decision_confidence_band: 'high' | 'medium' | 'low';

  // Enhanced Analytics
  jam_net_readiness: {
    jam_readiness_score: number; // 0-100
    net_readiness_score: number; // 0-100
    overall_readiness: 'ready' | 'building' | 'not_ready';
    jam_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    net_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
  };

  application_portfolio: {
    portfolio_strength_score: number; // 0-100
    portfolio_band: 'strong' | 'moderate' | 'weak';
    project_types: string[];
    github_presence: 'active' | 'some' | 'none';
    skill_gaps: string[];
  };

  financial_feasibility_analysis: {
    pg_financial_feasibility: 'feasible' | 'challenging' | 'not_feasible';
    loan_impact: 'none' | 'low' | 'medium' | 'high';
    income_urgency_level: 'very_high' | 'high' | 'medium' | 'low';
    family_support_level: 'high' | 'medium' | 'low' | 'none';
    risk_tolerance: 'high' | 'medium' | 'low';
  };

  decision_clarity_analysis: {
    clarity_score: number; // 0-100
    clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
    primary_worries: string[];
    time_pressure_level: 'low' | 'medium' | 'high' | 'very_high';
    decision_paralysis_level: 'low' | 'medium' | 'high';
    support_system_strength: 'strong' | 'medium' | 'weak';
  };

  path_readiness: {
    msc_readiness_score: number; // 0-100
    phd_readiness_score: number; // 0-100
    industry_readiness_score: number; // 0-100
    teaching_readiness_score: number; // 0-100
    overall_transition_readiness: 'very_ready' | 'ready' | 'somewhat_ready' | 'not_ready';
  };
}

export interface BScMathY3Analytics {
  // Primary Analytics (8 Cards - Year 3 Decision Focus)
  specialization_clarity: string; // Derived from S1
  competitive_exam_readiness: string; // Derived from S2
  financial_reality: string; // Derived from S3
  career_commitment: string; // Derived from S4
  application_readiness: string; // Derived from S5
  research_vs_industry_clarity: string; // Derived from S6
  geographic_mobility: string; // Derived from S7
  decision_anxiety: string; // Derived from S8

  // Enhanced Analytics (5 for Year 3)
  jam_net_readiness: BScMathY3Indices['jam_net_readiness'];
  application_portfolio: BScMathY3Indices['application_portfolio'];
  financial_feasibility: BScMathY3Indices['financial_feasibility_analysis'];
  decision_clarity: BScMathY3Indices['decision_clarity_analysis'];
  path_readiness: BScMathY3Indices['path_readiness'];

  // Path Recommendations
  recommended_paths: Array<{
    path_id: string;
    path_name: string;
    fit_score: number; // 0-100
    feasibility_score: number; // 0-100
    confidence: 'high' | 'medium' | 'low';
    description: string;
  }>;

  // Internal
  signals: BScMathY3Signals;
  indices: BScMathY3Indices;
  confidence_score: number; // Overall confidence in analytics
}

// =====================================================
// CORE ANALYTICS FUNCTIONS
// =====================================================

/**
 * Normalize signal to 0-1 scale
 */
function normalizeSignal(rawScore: number, min: number = 0, max: number = 10): number {
  const normalized = (rawScore - min) / (max - min);
  return Math.max(0, Math.min(1, normalized));
}

/**
 * Compute Year-3 indices from signals
 */
export function computeBScMathY3Indices(signals: BScMathY3Signals): BScMathY3Indices {
  // 1. Specialization Clarity Score (S1)
  const specialization_clarity_score = Math.round(
    (signals.specialization_clarity_high * 0.4 +
      signals.specialization_clarity_medium * 0.3 +
      signals.specialization_clarity_low * 0.2 +
      (1 - signals.subject_fatigue) * 0.1) * 100
  );

  const specialization_clarity_band: BScMathY3Indices['specialization_clarity_band'] =
    specialization_clarity_score >= 70 ? 'very_clear' :
    specialization_clarity_score >= 40 ? 'somewhat_clear' : 'unclear';

  // 2. Competitive Readiness Score (S2) - JAM/NET
  const jam_readiness = signals.jam_prep_early * 0.4 + signals.jam_prep_medium * 0.3 +
    signals.jam_prep_late * 0.2 + signals.jam_prep_not_started * 0.1;
  const net_readiness = signals.net_prep_early * 0.4 + signals.net_prep_medium * 0.3 +
    signals.net_prep_late * 0.2 + signals.net_prep_not_started * 0.1;
  const exam_confidence = (signals.jam_confidence_top_tier + signals.jam_confidence_high +
    signals.net_confidence_top_tier + signals.net_confidence_high) / 4;
  
  const competitive_readiness_score = Math.round(
    (Math.max(jam_readiness, net_readiness) * 0.5 + exam_confidence * 0.5) * 100
  );

  const competitive_readiness_band: BScMathY3Indices['competitive_readiness_band'] =
    competitive_readiness_score >= 60 ? 'ready' :
    competitive_readiness_score >= 30 ? 'building' : 'not_ready';

  // 3. Financial Feasibility Score (S3)
  const family_support = signals.pg_support_high * 0.4 + signals.pg_support_medium * 0.3 +
    signals.pg_support_low * 0.2 + signals.pg_support_none * 0.1;
  const loan_impact_score = signals.loan_burden_none * 0.4 + signals.loan_burden_low * 0.3 +
    signals.loan_burden_medium * 0.2 + signals.loan_burden_high * 0.1;
  const income_urgency = signals.income_urgency_low * 0.4 + signals.income_urgency_medium * 0.3 +
    signals.income_urgency_high * 0.2 + signals.income_urgency_very_high * 0.1;
  
  const financial_feasibility_score = Math.round(
    (family_support * 0.4 + (1 - loan_impact_score) * 0.3 + (1 - income_urgency) * 0.3) * 100
  );

  const financial_feasibility_band: BScMathY3Indices['financial_feasibility_band'] =
    financial_feasibility_score >= 60 ? 'feasible' :
    financial_feasibility_score >= 40 ? 'challenging' : 'not_feasible';

  // 4. Career Commitment Score (S4)
  const commitment_level = signals.commitment_level_very_high * 0.4 +
    signals.commitment_level_high * 0.3 + signals.commitment_level_medium * 0.2 +
    signals.commitment_level_low * 0.1;
  const math_identity = signals.math_identity_pride_high * 0.4 +
    signals.math_identity_pride_medium * 0.3 + signals.math_identity_pride_low * 0.2;
  const pivot_resistance = signals.pivot_resistance * 0.3;
  
  const career_commitment_score = Math.round(
    (commitment_level * 0.4 + math_identity * 0.4 + pivot_resistance * 0.2) * 100
  );

  const career_commitment_band: BScMathY3Indices['career_commitment_band'] =
    career_commitment_score >= 70 ? 'very_committed' :
    career_commitment_score >= 50 ? 'committed' :
    career_commitment_score >= 30 ? 'exploring' : 'low_commitment';

  // 5. Application Readiness Score (S5)
  const portfolio_strength = signals.portfolio_strength_high * 0.4 +
    signals.portfolio_strength_medium * 0.3 + signals.portfolio_strength_low * 0.2;
  const coding_skills = signals.coding_proficiency_high * 0.4 + signals.coding_proficiency_medium * 0.3 +
    signals.coding_proficiency_low * 0.2 + signals.coding_proficiency_none * 0.1;
  const research_experience = signals.research_experience_yes * 0.4;
  const skill_building = signals.skill_building_momentum_high * 0.4 +
    signals.skill_building_momentum_medium * 0.3 + signals.skill_building_momentum_low * 0.2;
  
  const application_readiness_score = Math.round(
    (portfolio_strength * 0.3 + coding_skills * 0.3 + research_experience * 0.2 +
      skill_building * 0.2) * 100
  );

  const application_readiness_band: BScMathY3Indices['application_readiness_band'] =
    application_readiness_score >= 60 ? 'ready' :
    application_readiness_score >= 30 ? 'building' : 'not_ready';

  // 6. Research vs Industry Clarity (S6)
  const research_preference = signals.research_interest_very_high * 0.3 +
    signals.research_interest_high * 0.25 + signals.research_interest_medium * 0.2;
  const industry_preference = signals.industry_interest_very_high * 0.3 +
    signals.industry_interest_high * 0.25 + signals.industry_interest_medium * 0.2;
  const research_vs_industry_diff = Math.abs(research_preference - industry_preference);
  
  const research_vs_industry_clarity = Math.round(
    (research_vs_industry_diff * 0.6 + 
      (signals.research_vs_industry_research + signals.research_vs_industry_industry) * 0.4) * 100
  );

  const research_vs_industry_band: BScMathY3Indices['research_vs_industry_band'] =
    signals.research_vs_industry_research > 0.5 ? 'research' :
    signals.research_vs_industry_research_leaning > 0.3 ? 'research_leaning' :
    signals.research_vs_industry_industry_leaning > 0.3 ? 'industry_leaning' :
    signals.research_vs_industry_industry > 0.5 ? 'industry' : 'unclear';

  // 7. Geographic Flexibility Score (S7)
  const mobility_score = signals.mobility_very_high * 0.4 + signals.mobility_high * 0.3 +
    signals.mobility_medium * 0.2 + signals.mobility_low * 0.1;
  const location_constraints = signals.location_constraint_none * 0.4 +
    signals.location_constraint_low * 0.3 + signals.location_constraint_high * 0.2;
  
  const geographic_flexibility_score = Math.round(
    (mobility_score * 0.6 + (1 - location_constraints) * 0.4) * 100
  );

  // 8. Decision Confidence Score (S8)
  const decision_clarity = signals.decision_clarity_high * 0.4 +
    signals.decision_clarity_medium * 0.3 + signals.decision_clarity_low * 0.2;
  const time_pressure = signals.time_pressure_low * 0.4 + signals.time_pressure_medium * 0.3 +
    signals.time_pressure_high * 0.2 + signals.time_pressure_very_high * 0.1;
  const decision_paralysis = signals.decision_paralysis_low * 0.4 +
    signals.decision_paralysis_medium * 0.3 + signals.decision_paralysis_high * 0.2;
  const support_system = signals.support_system_strong * 0.4 +
    signals.support_system_medium * 0.3 + signals.support_system_weak * 0.2;
  
  const decision_confidence_score = Math.round(
    (decision_clarity * 0.4 + (1 - time_pressure) * 0.2 + (1 - decision_paralysis) * 0.2 +
      support_system * 0.2) * 100
  );

  const decision_confidence_band: BScMathY3Indices['decision_confidence_band'] =
    decision_confidence_score >= 70 ? 'high' :
    decision_confidence_score >= 40 ? 'medium' : 'low';

  // Enhanced Analytics: JAM/NET Readiness
  const jam_readiness_score = Math.round(
    (signals.jam_prep_early * 0.3 + signals.jam_prep_medium * 0.25 +
      signals.jam_prep_late * 0.2 + signals.jam_prep_not_started * 0.1 +
      signals.jam_confidence_top_tier * 0.3 + signals.jam_confidence_high * 0.25 +
      signals.jam_confidence_medium * 0.2) * 100
  );

  const net_readiness_score = Math.round(
    (signals.net_prep_early * 0.3 + signals.net_prep_medium * 0.25 +
      signals.net_prep_late * 0.2 + signals.net_prep_not_started * 0.1 +
      signals.net_confidence_top_tier * 0.3 + signals.net_confidence_high * 0.25 +
      signals.net_confidence_medium * 0.2) * 100
  );

  const overall_readiness: 'ready' | 'building' | 'not_ready' =
    Math.max(jam_readiness_score, net_readiness_score) >= 60 ? 'ready' :
    Math.max(jam_readiness_score, net_readiness_score) >= 30 ? 'building' : 'not_ready';

  const jam_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.jam_confidence_top_tier > 0.5 ? 'top_tier' :
    signals.jam_confidence_high > 0.5 ? 'high' :
    signals.jam_confidence_medium > 0.5 ? 'medium' :
    signals.jam_confidence_low > 0.5 ? 'low' : 'uncertain';

  const net_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.net_confidence_top_tier > 0.5 ? 'top_tier' :
    signals.net_confidence_high > 0.5 ? 'high' :
    signals.net_confidence_medium > 0.5 ? 'medium' :
    signals.net_confidence_low > 0.5 ? 'low' : 'uncertain';

  // Enhanced Analytics: Application Portfolio
  const portfolio_strength_score = Math.round(
    (signals.portfolio_strength_high * 0.4 + signals.portfolio_strength_medium * 0.3 +
      signals.portfolio_strength_low * 0.2) * 100
  );

  const portfolio_band: 'strong' | 'moderate' | 'weak' =
    portfolio_strength_score >= 60 ? 'strong' :
    portfolio_strength_score >= 30 ? 'moderate' : 'weak';

  const project_types: string[] = [];
  if (signals.portfolio_github > 0.5) project_types.push('GitHub Projects');
  if (signals.portfolio_research > 0.5) project_types.push('Research');
  if (signals.portfolio_competitive > 0.5) project_types.push('Competitive Programming');
  if (signals.portfolio_modeling > 0.5) project_types.push('Mathematical Modeling');
  if (signals.portfolio_publications > 0.5) project_types.push('Publications');

  const github_presence: 'active' | 'some' | 'none' =
    signals.portfolio_github > 0.7 ? 'active' :
    signals.portfolio_github > 0.3 ? 'some' : 'none';

  const skill_gaps: string[] = [];
  if (signals.coding_proficiency_none > 0.5 || signals.coding_proficiency_low > 0.5) {
    skill_gaps.push('Coding/Programming');
  }
  if (signals.skill_building_low > 0.5) {
    skill_gaps.push('Skill Building');
  }
  if (signals.research_experience_yes < 0.3) {
    skill_gaps.push('Research Experience');
  }

  // Enhanced Analytics: Financial Feasibility Analysis
  const pg_financial_feasibility: 'feasible' | 'challenging' | 'not_feasible' =
    financial_feasibility_band;

  const loan_impact: 'none' | 'low' | 'medium' | 'high' =
    signals.loan_burden_none > 0.5 ? 'none' :
    signals.loan_burden_low > 0.5 ? 'low' :
    signals.loan_burden_medium > 0.5 ? 'medium' : 'high';

  const income_urgency_level: 'very_high' | 'high' | 'medium' | 'low' =
    signals.income_urgency_very_high > 0.5 ? 'very_high' :
    signals.income_urgency_high > 0.5 ? 'high' :
    signals.income_urgency_medium > 0.5 ? 'medium' : 'low';

  const family_support_level: 'high' | 'medium' | 'low' | 'none' =
    signals.pg_support_high > 0.5 ? 'high' :
    signals.pg_support_medium > 0.5 ? 'medium' :
    signals.pg_support_low > 0.5 ? 'low' : 'none';

  const risk_tolerance: 'high' | 'medium' | 'low' =
    signals.financial_risk_tolerance_high > 0.5 ? 'high' :
    signals.financial_risk_tolerance_medium > 0.5 ? 'medium' : 'low';

  // Enhanced Analytics: Decision Clarity Analysis
  const clarity_score = decision_confidence_score;
  const clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear' =
    clarity_score >= 70 ? 'very_clear' :
    clarity_score >= 40 ? 'somewhat_clear' : 'unclear';

  const primary_worries: string[] = [];
  if (signals.worry_financial > 0.5) primary_worries.push('Financial');
  if (signals.worry_career > 0.5) primary_worries.push('Career Path');
  if (signals.worry_family > 0.5) primary_worries.push('Family Expectations');
  if (signals.worry_competitiveness > 0.5) primary_worries.push('Competitiveness');
  if (signals.worry_time > 0.5) primary_worries.push('Time Pressure');

  const time_pressure_level: 'low' | 'medium' | 'high' | 'very_high' =
    signals.time_pressure_very_high > 0.5 ? 'very_high' :
    signals.time_pressure_high > 0.5 ? 'high' :
    signals.time_pressure_medium > 0.5 ? 'medium' : 'low';

  const decision_paralysis_level: 'low' | 'medium' | 'high' =
    signals.decision_paralysis_high > 0.5 ? 'high' :
    signals.decision_paralysis_medium > 0.5 ? 'medium' : 'low';

  const support_system_strength: 'strong' | 'medium' | 'weak' =
    signals.support_system_strong > 0.5 ? 'strong' :
    signals.support_system_medium > 0.5 ? 'medium' : 'weak';

  // Enhanced Analytics: Path Readiness
  const msc_readiness_score = Math.round(
    (signals.msc_readiness_very_high * 0.4 + signals.msc_readiness_high * 0.3 +
      signals.msc_readiness_medium * 0.2 + signals.msc_readiness_low * 0.1) * 100
  );

  const phd_readiness_score = Math.round(
    (signals.phd_readiness_very_high * 0.5 + signals.phd_readiness_high * 0.3 +
      signals.phd_readiness_low * 0.2) * 100
  );

  const industry_readiness_score = Math.round(
    (signals.industry_readiness_very_high * 0.4 + signals.industry_readiness_high * 0.3 +
      signals.industry_readiness_medium * 0.2 + signals.industry_readiness_low * 0.1) * 100
  );

  const teaching_readiness_score = Math.round(
    (signals.teaching_readiness_very_high * 0.5 + signals.teaching_readiness_high * 0.3 +
      signals.teaching_readiness_low * 0.2) * 100
  );

  const overall_transition_readiness: 'very_ready' | 'ready' | 'somewhat_ready' | 'not_ready' =
    signals.transition_readiness_very_high > 0.5 ? 'very_ready' :
    signals.transition_readiness_high > 0.5 ? 'ready' :
    signals.transition_readiness_medium > 0.5 ? 'somewhat_ready' : 'not_ready';

  return {
    // Core Indices
    specialization_clarity_score,
    competitive_readiness_score,
    financial_feasibility_score,
    career_commitment_score,
    application_readiness_score,
    research_vs_industry_clarity,
    geographic_flexibility_score,
    decision_confidence_score,

    // Bands
    specialization_clarity_band,
    competitive_readiness_band,
    financial_feasibility_band,
    career_commitment_band,
    application_readiness_band,
    research_vs_industry_band,
    decision_confidence_band,

    // Enhanced Analytics
    jam_net_readiness: {
      jam_readiness_score,
      net_readiness_score,
      overall_readiness,
      jam_confidence_tier,
      net_confidence_tier,
    },

    application_portfolio: {
      portfolio_strength_score,
      portfolio_band,
      project_types,
      github_presence,
      skill_gaps,
    },

    financial_feasibility_analysis: {
      pg_financial_feasibility,
      loan_impact,
      income_urgency_level,
      family_support_level,
      risk_tolerance,
    },

    decision_clarity_analysis: {
      clarity_score,
      clarity_band,
      primary_worries,
      time_pressure_level,
      decision_paralysis_level,
      support_system_strength,
    },

    path_readiness: {
      msc_readiness_score,
      phd_readiness_score,
      industry_readiness_score,
      teaching_readiness_score,
      overall_transition_readiness,
    },
  };
}

/**
 * Generate primary analytics strings from indices
 */
export function generateBScMathY3PrimaryAnalytics(indices: BScMathY3Indices): Omit<BScMathY3Analytics, 'signals' | 'indices' | 'confidence_score' | 'recommended_paths'> {
  // Specialization Clarity
  const specialization_clarity = indices.specialization_clarity_band === 'very_clear'
    ? `Clear mathematical specialization (${indices.specialization_clarity_score}%) - Strong direction`
    : indices.specialization_clarity_band === 'somewhat_clear'
    ? `Somewhat clear specialization (${indices.specialization_clarity_score}%) - Narrowing focus`
    : `Unclear specialization (${indices.specialization_clarity_score}%) - Still exploring`;

  // Competitive Exam Readiness
  const competitive_exam_readiness = indices.competitive_readiness_band === 'ready'
    ? `Ready for JAM/NET (${indices.competitive_readiness_score}%) - Good preparation`
    : indices.competitive_readiness_band === 'building'
    ? `Building exam readiness (${indices.competitive_readiness_score}%) - Making progress`
    : `Not ready for exams (${indices.competitive_readiness_score}%) - Need preparation`;

  // Financial Reality
  const financial_reality = indices.financial_feasibility_band === 'feasible'
    ? `Financially feasible for PG (${indices.financial_feasibility_score}%) - Good support`
    : indices.financial_feasibility_band === 'challenging'
    ? `Challenging financial situation (${indices.financial_feasibility_score}%) - Manageable`
    : `Not financially feasible (${indices.financial_feasibility_score}%) - Constraints exist`;

  // Career Commitment
  const career_commitment = indices.career_commitment_band === 'very_committed'
    ? `Very committed to mathematics (${indices.career_commitment_score}%) - Strong dedication`
    : indices.career_commitment_band === 'committed'
    ? `Committed to mathematics (${indices.career_commitment_score}%) - Clear path`
    : indices.career_commitment_band === 'exploring'
    ? `Exploring options (${indices.career_commitment_score}%) - Open to alternatives`
    : `Low commitment (${indices.career_commitment_score}%) - Considering pivot`;

  // Application Readiness
  const application_readiness = indices.application_readiness_band === 'ready'
    ? `Ready for applications (${indices.application_readiness_score}%) - Strong profile`
    : indices.application_readiness_band === 'building'
    ? `Building application profile (${indices.application_readiness_score}%) - In progress`
    : `Not ready for applications (${indices.application_readiness_score}%) - Need work`;

  // Research vs Industry Clarity
  const research_vs_industry_clarity = indices.research_vs_industry_band === 'research'
    ? `Prefer research path (${indices.research_vs_industry_clarity}% clarity) - Academic focus`
    : indices.research_vs_industry_band === 'research_leaning'
    ? `Leaning towards research (${indices.research_vs_industry_clarity}% clarity) - Open to industry`
    : indices.research_vs_industry_band === 'industry_leaning'
    ? `Leaning towards industry (${indices.research_vs_industry_clarity}% clarity) - Open to research`
    : indices.research_vs_industry_band === 'industry'
    ? `Prefer industry path (${indices.research_vs_industry_clarity}% clarity) - Applied focus`
    : `Unclear preference (${indices.research_vs_industry_clarity}% clarity) - Need exploration`;

  // Geographic Mobility
  const geographic_mobility = indices.geographic_flexibility_score >= 70
    ? `High geographic flexibility (${indices.geographic_flexibility_score}%) - Can relocate`
    : indices.geographic_flexibility_score >= 40
    ? `Moderate geographic flexibility (${indices.geographic_flexibility_score}%) - Some constraints`
    : `Low geographic flexibility (${indices.geographic_flexibility_score}%) - Location constraints`;

  // Decision Anxiety
  const decision_anxiety = indices.decision_confidence_band === 'high'
    ? `High decision confidence (${indices.decision_confidence_score}%) - Clear direction`
    : indices.decision_confidence_band === 'medium'
    ? `Moderate decision confidence (${indices.decision_confidence_score}%) - Some clarity`
    : `Low decision confidence (${indices.decision_confidence_score}%) - Need guidance`;

  return {
    specialization_clarity,
    competitive_exam_readiness,
    financial_reality,
    career_commitment,
    application_readiness,
    research_vs_industry_clarity,
    geographic_mobility,
    decision_anxiety,

    jam_net_readiness: indices.jam_net_readiness,
    application_portfolio: indices.application_portfolio,
    financial_feasibility: indices.financial_feasibility_analysis,
    decision_clarity: indices.decision_clarity_analysis,
    path_readiness: indices.path_readiness,
  };
}

/**
 * Main function to compute all B.Sc Mathematics Year 3 analytics
 */
export function computeBScMathY3Analytics(signals: BScMathY3Signals): BScMathY3Analytics {
  const indices = computeBScMathY3Indices(signals);
  const primaryAnalytics = generateBScMathY3PrimaryAnalytics(indices);

  // Compute confidence score (average of all core indices)
  const confidence_score = Math.round(
    (indices.specialization_clarity_score +
      indices.competitive_readiness_score +
      indices.financial_feasibility_score +
      indices.career_commitment_score +
      indices.application_readiness_score +
      indices.research_vs_industry_clarity +
      indices.geographic_flexibility_score +
      indices.decision_confidence_score) / 8
  );

  // Generate path recommendations (to be enhanced with path recommendation logic)
  const recommended_paths: BScMathY3Analytics['recommended_paths'] = [];

  return {
    ...primaryAnalytics,
    recommended_paths,
    signals,
    indices,
    confidence_score,
  };
}



