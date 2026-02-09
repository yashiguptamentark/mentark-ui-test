/**
 * B.Sc Physics Year 3 Analytics Engine
 * Computes analytics for third-year physics students
 * Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness
 * 
 * Year 3 Framing: Decision & Commitment - "What am I? What do I want? What can I do?"
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScPhysicsY3Signals {
  // S1: Subject Specialization Clarity (Q1-Q6)
  theoretical_depth_interest: number;
  experimental_solid_state: number;
  theoretical_cosmology: number;
  experimental_nuclear: number;
  applied_optics: number;
  computational_affinity: number;
  theoretical_stat_mech: number;
  subject_fatigue: number;
  research_drive_high: number;
  industry_application_interest: number;
  teaching_interest: number;
  curiosity_without_commitment: number;
  specialization_clarity_high: number;
  specialization_clarity_medium: number;
  specialization_clarity_low: number;
  experimental_innovation: number;
  experimental_protocol_comfort: number;
  data_analysis_preference: number;
  lab_avoidance: number;
  theoretical_problem_solving: number;
  computational_problem_solving: number;
  experimental_problem_solving: number;
  applied_problem_solving: number;
  physics_identity_strong: number;
  physics_identity_moderate: number;
  physics_identity_weak: number;

  // S2: Competitive Exam Readiness (Q7-Q12)
  jam_prep_early: number;
  jam_prep_medium: number;
  jam_prep_late: number;
  jam_prep_not_started: number;
  jam_not_considering: number;
  gate_prep_early: number;
  gate_prep_medium: number;
  gate_prep_late: number;
  gate_prep_not_started: number;
  gate_not_considering: number;
  jam_confidence_top_tier: number;
  jam_confidence_high: number;
  jam_confidence_medium: number;
  jam_confidence_low: number;
  jam_uncertainty: number;
  gate_confidence_top_tier: number;
  gate_confidence_high: number;
  gate_confidence_medium: number;
  gate_confidence_low: number;
  gate_uncertainty: number;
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
  physics_commitment_very_high: number;
  physics_commitment_high: number;
  physics_commitment_conditional: number;
  physics_commitment_low: number;
  pivot_data_science_openness: number;
  pivot_tech_openness: number;
  pivot_finance_openness: number;
  pivot_business_openness: number;
  pivot_teaching_openness: number;
  pivot_resistance: number;
  degree_alignment_high: number;
  degree_alignment_medium: number;
  degree_alignment_low: number;
  degree_regret: number;
  physics_identity_pride_high: number;
  physics_identity_pride_medium: number;
  physics_identity_pride_low: number;
  vision_research: number;
  vision_industry_rd: number;
  vision_tech: number;
  vision_teaching: number;
  vision_business: number;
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
  internship_experience_yes: number;
  internship_attempted: number;
  internship_planned: number;
  internship_not_considering: number;
  research_experience_yes: number;
  research_exposure_medium: number;
  research_exposure_none: number;
  skill_coding: number;
  skill_data_analysis: number;
  skill_scientific_writing: number;
  skill_teaching: number;
  skill_building_low: number;
  application_readiness_high: number;
  application_readiness_medium: number;
  application_readiness_low: number;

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
  worry_exam_failure: number;
  worry_financial: number;
  worry_wrong_choice: number;
  worry_time_waste: number;
  worry_family: number;
  worry_comparison: number;
  time_pressure_low: number;
  time_pressure_medium: number;
  time_pressure_high: number;
  time_pressure_very_high: number;
  decision_paralysis_low: number;
  decision_paralysis_medium: number;
  decision_paralysis_high: number;
  support_system_strong: number;
  support_system_medium: number;
  support_system_weak: number;

  // Enhanced Analytics Signals (Q46-Q50)
  jam_prep_intensity_very_high: number;
  jam_prep_intensity_high: number;
  jam_prep_intensity_medium: number;
  jam_prep_intensity_low: number;
  jam_prep_intensity_none: number;
  jam_mock_performance_top: number;
  jam_mock_performance_high: number;
  jam_mock_performance_medium: number;
  jam_mock_performance_low: number;
  jam_mock_performance_unknown: number;
  portfolio_computational: number;
  portfolio_experimental: number;
  portfolio_theoretical: number;
  portfolio_data_analysis: number;
  portfolio_none: number;
  portfolio_github_active: number;
  portfolio_github_some: number;
  portfolio_github_none: number;
}

export interface BScPhysicsY3Indices {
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
  jam_gate_readiness: {
    jam_readiness_score: number; // 0-100
    gate_readiness_score: number; // 0-100
    overall_readiness: 'ready' | 'building' | 'not_ready';
    jam_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    gate_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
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
}

export interface BScPhysicsY3Analytics {
  // Primary Analytics (8 Cards - Year 3 Decision Focus)
  specialization_clarity: string; // Derived from S1
  competitive_exam_readiness: string; // Derived from S2
  financial_reality: string; // Derived from S3
  career_commitment: string; // Derived from S4
  application_readiness: string; // Derived from S5
  research_vs_industry_clarity: string; // Derived from S6
  geographic_mobility: string; // Derived from S7
  decision_anxiety: string; // Derived from S8

  // Enhanced Analytics (4 for Year 3)
  jam_gate_readiness: BScPhysicsY3Indices['jam_gate_readiness'];
  application_portfolio: BScPhysicsY3Indices['application_portfolio'];
  financial_feasibility: BScPhysicsY3Indices['financial_feasibility_analysis'];
  decision_clarity: BScPhysicsY3Indices['decision_clarity_analysis'];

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
  signals: BScPhysicsY3Signals;
  indices: BScPhysicsY3Indices;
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
export function computeBScPhysicsY3Indices(signals: BScPhysicsY3Signals): BScPhysicsY3Indices {
  // 1. Specialization Clarity Score (S1)
  const specialization_clarity_score = Math.round(
    (signals.specialization_clarity_high * 0.4 +
      signals.specialization_clarity_medium * 0.3 +
      signals.specialization_clarity_low * 0.2 +
      (1 - signals.subject_fatigue) * 0.1) * 100
  );

  const specialization_clarity_band: BScPhysicsY3Indices['specialization_clarity_band'] =
    specialization_clarity_score >= 70 ? 'very_clear' :
    specialization_clarity_score >= 40 ? 'somewhat_clear' : 'unclear';

  // 2. Competitive Readiness Score (S2)
  const jam_readiness = signals.jam_prep_early * 0.4 + signals.jam_prep_medium * 0.3 +
    signals.jam_prep_late * 0.2 + signals.jam_prep_not_started * 0.1;
  const gate_readiness = signals.gate_prep_early * 0.4 + signals.gate_prep_medium * 0.3 +
    signals.gate_prep_late * 0.2 + signals.gate_prep_not_started * 0.1;
  const exam_confidence = (signals.jam_confidence_top_tier + signals.jam_confidence_high +
    signals.gate_confidence_top_tier + signals.gate_confidence_high) / 4;
  
  const competitive_readiness_score = Math.round(
    (Math.max(jam_readiness, gate_readiness) * 0.5 + exam_confidence * 0.5) * 100
  );

  const competitive_readiness_band: BScPhysicsY3Indices['competitive_readiness_band'] =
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

  const financial_feasibility_band: BScPhysicsY3Indices['financial_feasibility_band'] =
    financial_feasibility_score >= 60 ? 'feasible' :
    financial_feasibility_score >= 40 ? 'challenging' : 'not_feasible';

  // 4. Career Commitment Score (S4)
  const commitment_level = signals.commitment_level_very_high * 0.4 +
    signals.commitment_level_high * 0.3 + signals.commitment_level_medium * 0.2 +
    signals.commitment_level_low * 0.1;
  const physics_identity = signals.physics_identity_pride_high * 0.4 +
    signals.physics_identity_pride_medium * 0.3 + signals.physics_identity_pride_low * 0.2;
  const pivot_resistance = signals.pivot_resistance * 0.3;
  
  const career_commitment_score = Math.round(
    (commitment_level * 0.4 + physics_identity * 0.4 + pivot_resistance * 0.2) * 100
  );

  const career_commitment_band: BScPhysicsY3Indices['career_commitment_band'] =
    career_commitment_score >= 70 ? 'very_committed' :
    career_commitment_score >= 50 ? 'committed' :
    career_commitment_score >= 30 ? 'exploring' : 'low_commitment';

  // 5. Application Readiness Score (S5)
  const portfolio_strength = signals.portfolio_strength_high * 0.4 +
    signals.portfolio_strength_medium * 0.3 + signals.portfolio_strength_low * 0.2;
  const coding_skills = signals.coding_proficiency_high * 0.4 + signals.coding_proficiency_medium * 0.3 +
    signals.coding_proficiency_low * 0.2 + signals.coding_proficiency_none * 0.1;
  const research_experience = signals.research_experience_yes * 0.4 +
    signals.research_exposure_medium * 0.3 + signals.research_exposure_none * 0.2;
  const internship_experience = signals.internship_experience_yes * 0.3 +
    signals.internship_attempted * 0.2 + signals.internship_planned * 0.1;
  
  const application_readiness_score = Math.round(
    (portfolio_strength * 0.3 + coding_skills * 0.3 + research_experience * 0.2 +
      internship_experience * 0.2) * 100
  );

  const application_readiness_band: BScPhysicsY3Indices['application_readiness_band'] =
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

  const research_vs_industry_band: BScPhysicsY3Indices['research_vs_industry_band'] =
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

  const decision_confidence_band: BScPhysicsY3Indices['decision_confidence_band'] =
    decision_confidence_score >= 70 ? 'high' :
    decision_confidence_score >= 40 ? 'medium' : 'low';

  // Enhanced Analytics: JAM/GATE Readiness
  const jam_readiness_score = Math.round(
    (signals.jam_prep_intensity_very_high * 0.3 + signals.jam_prep_intensity_high * 0.25 +
      signals.jam_prep_intensity_medium * 0.2 + signals.jam_prep_intensity_low * 0.15 +
      signals.jam_mock_performance_top * 0.3 + signals.jam_mock_performance_high * 0.25 +
      signals.jam_mock_performance_medium * 0.2) * 100
  );

  const gate_readiness_score = Math.round(
    (signals.gate_prep_early * 0.3 + signals.gate_prep_medium * 0.25 +
      signals.gate_prep_late * 0.2 + signals.gate_confidence_top_tier * 0.3 +
      signals.gate_confidence_high * 0.25) * 100
  );

  const overall_readiness: 'ready' | 'building' | 'not_ready' =
    Math.max(jam_readiness_score, gate_readiness_score) >= 60 ? 'ready' :
    Math.max(jam_readiness_score, gate_readiness_score) >= 30 ? 'building' : 'not_ready';

  const jam_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.jam_confidence_top_tier > 0.5 ? 'top_tier' :
    signals.jam_confidence_high > 0.5 ? 'high' :
    signals.jam_confidence_medium > 0.5 ? 'medium' :
    signals.jam_confidence_low > 0.5 ? 'low' : 'uncertain';

  const gate_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.gate_confidence_top_tier > 0.5 ? 'top_tier' :
    signals.gate_confidence_high > 0.5 ? 'high' :
    signals.gate_confidence_medium > 0.5 ? 'medium' :
    signals.gate_confidence_low > 0.5 ? 'low' : 'uncertain';

  // Enhanced Analytics: Application Portfolio
  const portfolio_strength_score = Math.round(
    (signals.portfolio_strength_high * 0.4 + signals.portfolio_strength_medium * 0.3 +
      signals.portfolio_strength_low * 0.2) * 100
  );

  const portfolio_band: 'strong' | 'moderate' | 'weak' =
    portfolio_strength_score >= 60 ? 'strong' :
    portfolio_strength_score >= 30 ? 'moderate' : 'weak';

  const project_types: string[] = [];
  if (signals.portfolio_computational > 0.3) project_types.push('computational');
  if (signals.portfolio_experimental > 0.3) project_types.push('experimental');
  if (signals.portfolio_theoretical > 0.3) project_types.push('theoretical');
  if (signals.portfolio_data_analysis > 0.3) project_types.push('data_analysis');

  const github_presence: 'active' | 'some' | 'none' =
    signals.portfolio_github_active > 0.5 ? 'active' :
    signals.portfolio_github_some > 0.5 ? 'some' : 'none';

  const skill_gaps: string[] = [];
  if (signals.coding_proficiency_none > 0.5) skill_gaps.push('coding');
  if (signals.research_exposure_none > 0.5) skill_gaps.push('research_experience');
  if (signals.internship_not_considering > 0.5) skill_gaps.push('industry_exposure');

  // Enhanced Analytics: Financial Feasibility Analysis
  const pg_financial_feasibility: 'feasible' | 'challenging' | 'not_feasible' =
    financial_feasibility_score >= 60 ? 'feasible' :
    financial_feasibility_score >= 40 ? 'challenging' : 'not_feasible';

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
  if (signals.worry_exam_failure > 0.3) primary_worries.push('exam_failure');
  if (signals.worry_financial > 0.3) primary_worries.push('financial');
  if (signals.worry_wrong_choice > 0.3) primary_worries.push('wrong_choice');
  if (signals.worry_time_waste > 0.3) primary_worries.push('time_waste');
  if (signals.worry_family > 0.3) primary_worries.push('family');
  if (signals.worry_comparison > 0.3) primary_worries.push('comparison');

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

  return {
    specialization_clarity_score,
    competitive_readiness_score,
    financial_feasibility_score,
    career_commitment_score,
    application_readiness_score,
    research_vs_industry_clarity,
    geographic_flexibility_score,
    decision_confidence_score,
    specialization_clarity_band,
    competitive_readiness_band,
    financial_feasibility_band,
    career_commitment_band,
    application_readiness_band,
    research_vs_industry_band,
    decision_confidence_band,
    jam_gate_readiness: {
      jam_readiness_score,
      gate_readiness_score,
      overall_readiness,
      jam_confidence_tier,
      gate_confidence_tier,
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
  };
}

/**
 * Generate descriptive text for primary analytics
 */
function generateSpecializationClarityDescription(
  indices: BScPhysicsY3Indices,
  signals: BScPhysicsY3Signals
): string {
  if (indices.specialization_clarity_band === 'very_clear') {
    return `You have strong clarity about your physics specialization. Your interest in ${signals.theoretical_depth_interest > 0.5 ? 'theoretical' : signals.experimental_solid_state > 0.5 ? 'experimental' : 'computational'} physics shows you know where you want to focus.`;
  } else if (indices.specialization_clarity_band === 'somewhat_clear') {
    return `You're narrowing down your specialization but still exploring. This is normal for Year 3 - keep engaging with different areas to find your fit.`;
  } else {
    return `You're still exploring different physics areas. Consider talking to professors, doing projects, or attending seminars to discover what excites you most.`;
  }
}

function generateCompetitiveExamReadinessDescription(
  indices: BScPhysicsY3Indices
): string {
  if (indices.competitive_readiness_band === 'ready') {
    return `You're well-prepared for competitive exams. Your preparation and confidence suggest you have a good chance at top-tier institutes.`;
  } else if (indices.competitive_readiness_band === 'building') {
    return `You're building your exam preparation. Keep consistent practice and focus on weak areas to improve your chances.`;
  } else {
    return `You haven't started exam preparation yet. If you're planning to take JAM/GATE, start now - even 3-4 months of focused prep can make a difference.`;
  }
}

function generateFinancialRealityDescription(
  indices: BScPhysicsY3Indices
): string {
  if (indices.financial_feasibility_band === 'feasible') {
    return `Your financial situation allows for higher studies. You have family support and manageable financial constraints.`;
  } else if (indices.financial_feasibility_band === 'challenging') {
    return `Higher studies will be financially challenging but possible. Consider scholarships, part-time work, or lower-cost options.`;
  } else {
    return `Financial constraints make higher studies difficult. Consider job-first paths, part-time M.Sc, or scholarship-focused applications.`;
  }
}

function generateCareerCommitmentDescription(
  indices: BScPhysicsY3Indices
): string {
  if (indices.career_commitment_band === 'very_committed') {
    return `You're fully committed to continuing in physics. Your strong identity and commitment suggest you should pursue M.Sc/PhD paths.`;
  } else if (indices.career_commitment_band === 'committed') {
    return `You're committed to physics but open to alternatives. This flexibility can be valuable - explore both physics and pivot options.`;
  } else if (indices.career_commitment_band === 'exploring') {
    return `You're exploring your options and not fully committed to physics. Consider both physics paths and pivot opportunities.`;
  } else {
    return `You have low commitment to physics. Consider pivoting to data science, tech, or other fields where your skills transfer well.`;
  }
}

function generateApplicationReadinessDescription(
  indices: BScPhysicsY3Indices
): string {
  if (indices.application_readiness_band === 'ready') {
    return `You have a strong portfolio and are ready to apply. Your projects, skills, and experience make you competitive.`;
  } else if (indices.application_readiness_band === 'building') {
    return `You're building your application portfolio. Focus on completing projects, building GitHub presence, and gaining experience.`;
  } else {
    return `You need to build your application portfolio. Start with coding projects, research exposure, or internships to strengthen your profile.`;
  }
}

function generateResearchVsIndustryDescription(
  indices: BScPhysicsY3Indices
): string {
  if (indices.research_vs_industry_band === 'research') {
    return `You strongly prefer research work. Consider M.Sc → PhD path or research-focused M.Tech programs.`;
  } else if (indices.research_vs_industry_band === 'industry') {
    return `You prefer industry work. Consider M.Tech → Industry R&D or direct job paths with skill building.`;
  } else if (indices.research_vs_industry_band === 'research_leaning') {
    return `You lean towards research but are open to industry. Explore both paths - research internships and industry exposure.`;
  } else if (indices.research_vs_industry_band === 'industry_leaning') {
    return `You lean towards industry but are open to research. Consider M.Tech with research options or industry-focused paths.`;
  } else {
    return `You're unclear about research vs industry preference. Try both - do a research project and an internship to discover your fit.`;
  }
}

function generateGeographicMobilityDescription(
  indices: BScPhysicsY3Indices
): string {
  if (indices.geographic_flexibility_score >= 70) {
    return `You're highly flexible about location. This opens up many opportunities across India - apply broadly to maximize your options.`;
  } else if (indices.geographic_flexibility_score >= 40) {
    return `You have some location preferences but are flexible. Focus on metros and major cities where most opportunities are.`;
  } else {
    return `You have strong location constraints. This may limit options - consider remote work, online programs, or local opportunities.`;
  }
}

function generateDecisionAnxietyDescription(
  indices: BScPhysicsY3Indices
): string {
  if (indices.decision_confidence_band === 'high') {
    return `You have high decision clarity. You know what you want and are confident about your path.`;
  } else if (indices.decision_confidence_band === 'medium') {
    return `You have moderate decision clarity. You're narrowing down but need more information. Talk to seniors, professors, or career counselors.`;
  } else {
    return `You have low decision clarity and high anxiety. This is normal - Year 3 is a decision year. Seek guidance, explore options, and don't rush.`;
  }
}

/**
 * Generate path recommendations based on analytics
 */
function generatePathRecommendations(
  indices: BScPhysicsY3Indices,
  signals: BScPhysicsY3Signals
): BScPhysicsY3Analytics['recommended_paths'] {
  const paths: BScPhysicsY3Analytics['recommended_paths'] = [];

  // Path 1: M.Sc → PhD → Research
  if (indices.research_vs_industry_band === 'research' && 
      indices.competitive_readiness_band !== 'not_ready' &&
      indices.financial_feasibility_band !== 'not_feasible') {
    const fit_score = Math.round(
      (indices.research_vs_industry_clarity / 100) * 40 +
      (indices.competitive_readiness_score / 100) * 30 +
      (indices.financial_feasibility_score / 100) * 20 +
      (indices.career_commitment_score / 100) * 10
    );
    const feasibility_score = Math.round(
      (indices.competitive_readiness_score / 100) * 50 +
      (indices.financial_feasibility_score / 100) * 50
    );
    paths.push({
      path_id: 'msc_phd_research',
      path_name: 'M.Sc → PhD → Research',
      fit_score,
      feasibility_score,
      confidence: fit_score >= 70 ? 'high' : fit_score >= 50 ? 'medium' : 'low',
      description: 'Research-focused path leading to PhD and academic/research career',
    });
  }

  // Path 2: M.Tech → Industry R&D
  if (indices.research_vs_industry_band !== 'research' &&
      indices.competitive_readiness_band !== 'not_ready') {
    const fit_score = Math.round(
      ((100 - indices.research_vs_industry_clarity) / 100) * 40 +
      (indices.competitive_readiness_score / 100) * 30 +
      (indices.application_readiness_score / 100) * 20 +
      (indices.financial_feasibility_score / 100) * 10
    );
    const feasibility_score = Math.round(
      (indices.competitive_readiness_score / 100) * 50 +
      (indices.financial_feasibility_score / 100) * 50
    );
    paths.push({
      path_id: 'mtech_industry_rd',
      path_name: 'M.Tech → Industry R&D',
      fit_score,
      feasibility_score,
      confidence: fit_score >= 70 ? 'high' : fit_score >= 50 ? 'medium' : 'low',
      description: 'Industry-focused path with M.Tech leading to R&D roles',
    });
  }

  // Path 3: Direct Job → Pivot
  if (indices.financial_feasibility_band === 'not_feasible' ||
      indices.financial_feasibility_analysis.income_urgency_level === 'very_high' ||
      indices.career_commitment_band === 'low_commitment') {
    const fit_score = Math.round(
      (signals.pivot_data_science_openness * 0.3 + signals.pivot_tech_openness * 0.3 +
        signals.pivot_finance_openness * 0.2 + signals.pivot_business_openness * 0.2) * 100
    );
    const feasibility_score = Math.round(
      (indices.application_readiness_score / 100) * 60 +
      (indices.geographic_flexibility_score / 100) * 40
    );
    paths.push({
      path_id: 'direct_job_pivot',
      path_name: 'Direct Job → Pivot',
      fit_score,
      feasibility_score,
      confidence: fit_score >= 50 ? 'medium' : 'low',
      description: 'Start earning and pivot to data science, tech, or finance',
    });
  }

  // Path 4: Teaching Career
  if (signals.teaching_interest > 0.4 || signals.vision_teaching > 0.4) {
    const fit_score = Math.round(
      (signals.teaching_interest * 0.5 + signals.vision_teaching * 0.5) * 100
    );
    const feasibility_score = Math.round(
      (indices.financial_feasibility_score / 100) * 50 +
      (indices.application_readiness_score / 100) * 50
    );
    paths.push({
      path_id: 'teaching_career',
      path_name: 'Teaching Career',
      fit_score,
      feasibility_score,
      confidence: fit_score >= 60 ? 'high' : fit_score >= 40 ? 'medium' : 'low',
      description: 'B.Ed or M.Sc route leading to teaching career',
    });
  }

  // Sort by fit_score descending
  paths.sort((a, b) => b.fit_score - a.fit_score);

  return paths.slice(0, 4); // Return top 4 paths
}

/**
 * Main analytics computation function
 */
export function computeBScPhysicsY3Analytics(
  signals: BScPhysicsY3Signals
): BScPhysicsY3Analytics {
  // Compute indices
  const indices = computeBScPhysicsY3Indices(signals);

  // Generate primary analytics descriptions
  const specialization_clarity = generateSpecializationClarityDescription(indices, signals);
  const competitive_exam_readiness = generateCompetitiveExamReadinessDescription(indices);
  const financial_reality = generateFinancialRealityDescription(indices);
  const career_commitment = generateCareerCommitmentDescription(indices);
  const application_readiness = generateApplicationReadinessDescription(indices);
  const research_vs_industry_clarity = generateResearchVsIndustryDescription(indices);
  const geographic_mobility = generateGeographicMobilityDescription(indices);
  const decision_anxiety = generateDecisionAnxietyDescription(indices);

  // Generate path recommendations
  const recommended_paths = generatePathRecommendations(indices, signals);

  // Compute overall confidence score
  const confidence_score = Math.round(
    (indices.decision_confidence_score * 0.3 +
      indices.specialization_clarity_score * 0.2 +
      indices.competitive_readiness_score * 0.2 +
      indices.application_readiness_score * 0.15 +
      indices.financial_feasibility_score * 0.15)
  );

  return {
    specialization_clarity,
    competitive_exam_readiness,
    financial_reality,
    career_commitment,
    application_readiness,
    research_vs_industry_clarity,
    geographic_mobility,
    decision_anxiety,
    jam_gate_readiness: indices.jam_gate_readiness,
    application_portfolio: indices.application_portfolio,
    financial_feasibility: indices.financial_feasibility_analysis,
    decision_clarity: indices.decision_clarity_analysis,
    recommended_paths,
    signals,
    indices,
    confidence_score,
  };
}

