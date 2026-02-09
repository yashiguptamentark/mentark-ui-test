/**
 * B.Sc Biotechnology Year 3 Analytics Engine
 * Computes analytics for third-year biotechnology students
 * Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness
 * 
 * Year 3 Framing: Decision & Commitment - "What am I? What do I want? What can I do?"
 */

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBioY3Signals {
  // S1: Specialization & Research Direction (Q1-Q6)
  bsc_bio_y3_specialization_clarity: number;
  bsc_bio_y3_molecular_biology_affinity: number;
  bsc_bio_y3_biochemistry_affinity: number;
  bsc_bio_y3_microbiology_affinity: number;
  bsc_bio_y3_applied_biotech_affinity: number;
  bsc_bio_y3_bioinformatics_affinity: number;
  bsc_bio_y3_environmental_biotech_affinity: number;
  bsc_bio_y3_research_vs_industry_clarity: number;
  bsc_bio_y3_phd_interest_level: number;
  bsc_bio_y3_subject_fatigue: number;
  bsc_bio_y3_biotechnology_identity_strength: number;
  bsc_bio_y3_research_project_experience: number;
  bsc_bio_y3_industry_application_interest: number;

  // S2: Competitive Exam Readiness (Q7-Q12)
  bsc_bio_y3_gate_prep_status: number;
  bsc_bio_y3_csir_net_prep_status: number;
  bsc_bio_y3_exam_confidence_level: number;
  bsc_bio_y3_mock_test_performance: number;
  bsc_bio_y3_exam_preparation_intensity: number;
  bsc_bio_y3_exam_retry_willingness: number;
  bsc_bio_y3_gate_early_prep: number;
  bsc_bio_y3_gate_medium_prep: number;
  bsc_bio_y3_gate_late_prep: number;
  bsc_bio_y3_csir_early_prep: number;
  bsc_bio_y3_csir_medium_prep: number;
  bsc_bio_y3_top_tier_confidence: number;

  // S3: Financial Reality & Constraints (Q13-Q18)
  bsc_bio_y3_pg_financial_support: number;
  bsc_bio_y3_loan_burden_comfort: number;
  bsc_bio_y3_income_urgency: number;
  bsc_bio_y3_family_financial_pressure: number;
  bsc_bio_y3_financial_risk_tolerance: number;
  bsc_bio_y3_high_financial_support: number;
  bsc_bio_y3_moderate_financial_support: number;
  bsc_bio_y3_low_financial_support: number;
  bsc_bio_y3_very_high_income_urgency: number;

  // S4: Career Commitment & Identity (Q19-Q24)
  bsc_bio_y3_biotechnology_commitment: number;
  bsc_bio_y3_pivot_openness: number;
  bsc_bio_y3_degree_alignment_satisfaction: number;
  bsc_bio_y3_biotechnology_identity_pride: number;
  bsc_bio_y3_long_term_vision_clarity: number;
  bsc_bio_y3_overall_commitment_level: number;
  bsc_bio_y3_very_committed: number;
  bsc_bio_y3_committed_flexible: number;
  bsc_bio_y3_conditional_commitment: number;
  bsc_bio_y3_low_commitment: number;
  bsc_bio_y3_very_clear_vision: number;

  // S5: Application Readiness (Q25-Q30)
  bsc_bio_y3_portfolio_strength: number;
  bsc_bio_y3_research_portfolio: number;
  bsc_bio_y3_lab_experimental_portfolio: number;
  bsc_bio_y3_bioinformatics_portfolio: number;
  bsc_bio_y3_industry_portfolio: number;
  bsc_bio_y3_coding_proficiency: number;
  bsc_bio_y3_internship_experience: number;
  bsc_bio_y3_research_experience_depth: number;
  bsc_bio_y3_skill_building_activity: number;
  bsc_bio_y3_application_readiness: number;

  // S6: Research vs Industry Clarity (Q31-Q36)
  bsc_bio_y3_research_interest_intensity: number;
  bsc_bio_y3_industry_job_interest: number;
  bsc_bio_y3_phd_interest_clarity: number;
  bsc_bio_y3_industry_job_interest_strength: number;
  bsc_bio_y3_research_vs_industry_preference: number;
  bsc_bio_y3_work_env_academic: number;
  bsc_bio_y3_work_env_industry_rd: number;
  bsc_bio_y3_work_env_startup: number;
  bsc_bio_y3_work_env_teaching: number;
  bsc_bio_y3_very_high_research_interest: number;

  // S7: Geographic & Mobility (Q37-Q40)
  bsc_bio_y3_geographic_mobility: number;
  bsc_bio_y3_metro_necessity: number;
  bsc_bio_y3_city_preference: number;
  bsc_bio_y3_location_constraints: number;
  bsc_bio_y3_very_high_mobility: number;
  bsc_bio_y3_high_mobility: number;
  bsc_bio_y3_moderate_mobility: number;
  bsc_bio_y3_low_mobility: number;

  // S8: Decision Anxiety & Pressure (Q41-Q50)
  bsc_bio_y3_decision_clarity: number;
  bsc_bio_y3_exam_failure_worry: number;
  bsc_bio_y3_financial_worry: number;
  bsc_bio_y3_wrong_choice_worry: number;
  bsc_bio_y3_time_waste_worry: number;
  bsc_bio_y3_comparison_anxiety: number;
  bsc_bio_y3_time_pressure: number;
  bsc_bio_y3_decision_paralysis: number;
  bsc_bio_y3_support_system_strength: number;
  bsc_bio_y3_family_pressure_worry: number;
  bsc_bio_y3_very_high_time_pressure: number;
  bsc_bio_y3_high_decision_paralysis: number;
}

export interface BScBioY3Indices {
  // Core Indices (0-100)
  specialization_clarity_score: number;
  competitive_readiness_score: number;
  financial_feasibility_score: number;
  career_commitment_score: number;
  application_readiness_score: number;
  research_vs_industry_clarity_score: number;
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
  gate_csir_readiness: {
    gate_readiness_score: number; // 0-100
    csir_readiness_score: number; // 0-100
    overall_readiness: 'ready' | 'building' | 'not_ready';
    gate_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    csir_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
  };

  application_portfolio: {
    portfolio_strength_score: number; // 0-100
    portfolio_band: 'strong' | 'moderate' | 'weak';
    project_types: string[];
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

export interface BScBioY3PrimaryAnalytics {
  specialization_clarity: {
    clarity_level: string;
    top_areas: Array<{ area: string; affinity: number }>;
    research_vs_industry: string;
    description: string;
  };
  
  competitive_exam_readiness: {
    readiness_level: string;
    gate_status: string;
    csir_status: string;
    confidence_level: string;
    description: string;
  };
  
  financial_reality: {
    feasibility_level: string;
    family_support: string;
    income_urgency: string;
    loan_comfort: string;
    description: string;
  };
  
  career_commitment: {
    commitment_level: string;
    identity_strength: string;
    pivot_openness: string;
    vision_clarity: string;
    description: string;
  };
  
  application_readiness: {
    readiness_level: string;
    portfolio_strength: string;
    skill_gaps: string[];
    experience_depth: string;
    description: string;
  };
  
  research_vs_industry_clarity: {
    clarity_level: string;
    preference: string;
    work_env_preference: string;
    phd_interest: string;
    description: string;
  };
  
  geographic_mobility: {
    mobility_level: string;
    metro_necessity: string;
    location_constraints: string;
    city_preferences: string[];
    description: string;
  };
  
  decision_anxiety: {
    anxiety_level: string;
    primary_worries: string[];
    time_pressure: string;
    decision_paralysis: string;
    support_system: string;
    description: string;
  };
}

export interface BScBioY3EnhancedAnalytics {
  specialization_roadmap: {
    if_molecular_biology: string[];
    if_biochemistry: string[];
    if_microbiology: string[];
    if_applied_biotech: string[];
    if_bioinformatics: string[];
  };
  
  exam_preparation_timeline: {
    for_gate: {
      topics: string[];
      timeline: string;
    };
    for_csir_net: {
      topics: string[];
      timeline: string;
    };
  };
  
  risk_mitigation_plan: {
    risk_no_top_program: string;
    risk_phd_struggles: string;
    risk_no_jobs: string;
    backup_plans: string[];
  };
  
  career_recommendations: Array<{
    path: string;
    overall_score: number;
    alignment_score: number;
    feasibility_score: number;
    financial_feasibility: number;
    rationale: {
      strengths: string[];
      considerations: string[];
    };
  }>;
  
  focus_areas: Array<{
    area: string;
    priority: 'high' | 'medium' | 'low';
    rationale: string;
    action_items: string[];
  }>;
}

export interface BScBioY3Analytics {
  indices: BScBioY3Indices;
  primary_analytics: BScBioY3PrimaryAnalytics;
  enhanced_analytics: BScBioY3EnhancedAnalytics;
  confidence_score: number;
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
 * Main analytics computation function
 */
export function computeBScBioY3Analytics(
  signals: BScBioY3Signals
): BScBioY3Analytics {
  // Compute indices
  const indices = computeBScBioY3Indices(signals);

  // Compute primary analytics
  const primary_analytics = computePrimaryAnalytics(signals, indices);

  // Compute enhanced analytics
  const enhanced_analytics = computeEnhancedAnalytics(signals, indices);

  // Overall confidence score
  const confidence_score = computeConfidenceScore(signals, indices);

  return {
    indices,
    primary_analytics,
    enhanced_analytics,
    confidence_score,
  };
}

/**
 * Compute all indices
 */
export function computeBScBioY3Indices(signals: BScBioY3Signals): BScBioY3Indices {
  // 1. Specialization Clarity Score (S1)
  const specialization_clarity_score = Math.round(
    (signals.bsc_bio_y3_specialization_clarity * 0.4 +
      signals.bsc_bio_y3_biotechnology_identity_strength * 0.3 +
      signals.bsc_bio_y3_long_term_vision_clarity * 0.2 +
      (1 - signals.bsc_bio_y3_subject_fatigue) * 0.1) *
      100
  );

  const specialization_clarity_band: BScBioY3Indices['specialization_clarity_band'] =
    specialization_clarity_score >= 70
      ? 'very_clear'
      : specialization_clarity_score >= 40
      ? 'somewhat_clear'
      : 'unclear';

  // 2. Competitive Readiness Score (S2)
  const gate_readiness = signals.bsc_bio_y3_gate_early_prep * 0.4 +
    signals.bsc_bio_y3_gate_medium_prep * 0.3 +
    signals.bsc_bio_y3_gate_late_prep * 0.2;
  const csir_readiness = signals.bsc_bio_y3_csir_early_prep * 0.4 +
    signals.bsc_bio_y3_csir_medium_prep * 0.3;
  const exam_confidence = signals.bsc_bio_y3_exam_confidence_level * 0.5 +
    signals.bsc_bio_y3_top_tier_confidence * 0.5;

  const competitive_readiness_score = Math.round(
    (Math.max(gate_readiness, csir_readiness) * 0.5 + exam_confidence * 0.5) * 100
  );

  const competitive_readiness_band: BScBioY3Indices['competitive_readiness_band'] =
    competitive_readiness_score >= 60
      ? 'ready'
      : competitive_readiness_score >= 30
      ? 'building'
      : 'not_ready';

  // 3. Financial Feasibility Score (S3)
  const family_support = signals.bsc_bio_y3_high_financial_support * 0.4 +
    signals.bsc_bio_y3_moderate_financial_support * 0.3 +
    signals.bsc_bio_y3_low_financial_support * 0.2;
  const loan_comfort = signals.bsc_bio_y3_loan_burden_comfort;
  const income_urgency_inv = 1 - signals.bsc_bio_y3_income_urgency;

  const financial_feasibility_score = Math.round(
    (family_support * 0.4 + loan_comfort * 0.3 + income_urgency_inv * 0.3) * 100
  );

  const financial_feasibility_band: BScBioY3Indices['financial_feasibility_band'] =
    financial_feasibility_score >= 60
      ? 'feasible'
      : financial_feasibility_score >= 40
      ? 'challenging'
      : 'not_feasible';

  // 4. Career Commitment Score (S4)
  const commitment_level = signals.bsc_bio_y3_very_committed * 0.4 +
    signals.bsc_bio_y3_committed_flexible * 0.3 +
    signals.bsc_bio_y3_conditional_commitment * 0.2 +
    signals.bsc_bio_y3_low_commitment * 0.1;
  const identity_pride = signals.bsc_bio_y3_biotechnology_identity_pride;
  const pivot_resistance = 1 - signals.bsc_bio_y3_pivot_openness;

  const career_commitment_score = Math.round(
    (commitment_level * 0.4 + identity_pride * 0.4 + pivot_resistance * 0.2) * 100
  );

  const career_commitment_band: BScBioY3Indices['career_commitment_band'] =
    career_commitment_score >= 70
      ? 'very_committed'
      : career_commitment_score >= 50
      ? 'committed'
      : career_commitment_score >= 30
      ? 'exploring'
      : 'low_commitment';

  // 5. Application Readiness Score (S5)
  const portfolio_strength = signals.bsc_bio_y3_portfolio_strength;
  const experience_depth = (signals.bsc_bio_y3_research_experience_depth * 0.4 +
    signals.bsc_bio_y3_internship_experience * 0.3 +
    signals.bsc_bio_y3_skill_building_activity * 0.3);
  const coding_skill = signals.bsc_bio_y3_coding_proficiency;

  const application_readiness_score = Math.round(
    (portfolio_strength * 0.4 + experience_depth * 0.4 + coding_skill * 0.2) * 100
  );

  const application_readiness_band: BScBioY3Indices['application_readiness_band'] =
    application_readiness_score >= 60
      ? 'ready'
      : application_readiness_score >= 30
      ? 'building'
      : 'not_ready';

  // 6. Research vs Industry Clarity Score (S6)
  const research_interest = signals.bsc_bio_y3_research_interest_intensity;
  const industry_interest = signals.bsc_bio_y3_industry_job_interest;
  const clarity = signals.bsc_bio_y3_research_vs_industry_preference;

  const research_vs_industry_clarity_score = Math.round(
    (clarity * 0.5 + Math.abs(research_interest - industry_interest) * 0.5) * 100
  );

  const research_vs_industry_band: BScBioY3Indices['research_vs_industry_band'] =
    research_interest > industry_interest + 0.3
      ? 'research'
      : research_interest > industry_interest + 0.1
      ? 'research_leaning'
      : industry_interest > research_interest + 0.3
      ? 'industry'
      : industry_interest > research_interest + 0.1
      ? 'industry_leaning'
      : 'unclear';

  // 7. Geographic Flexibility Score (S7)
  const mobility = signals.bsc_bio_y3_geographic_mobility;
  const constraints_inv = 1 - signals.bsc_bio_y3_location_constraints;

  const geographic_flexibility_score = Math.round(
    (mobility * 0.6 + constraints_inv * 0.4) * 100
  );

  // 8. Decision Confidence Score (S8)
  const decision_clarity = signals.bsc_bio_y3_decision_clarity;
  const support_system = signals.bsc_bio_y3_support_system_strength;
  const paralysis_inv = 1 - signals.bsc_bio_y3_decision_paralysis;
  const pressure_inv = 1 - signals.bsc_bio_y3_time_pressure;

  const decision_confidence_score = Math.round(
    (decision_clarity * 0.4 + support_system * 0.3 + paralysis_inv * 0.2 + pressure_inv * 0.1) * 100
  );

  const decision_confidence_band: BScBioY3Indices['decision_confidence_band'] =
    decision_confidence_score >= 70
      ? 'high'
      : decision_confidence_score >= 40
      ? 'medium'
      : 'low';

  // Enhanced Analytics: GATE/CSIR Readiness
  const gate_readiness_score = Math.round(
    (gate_readiness * 0.5 + signals.bsc_bio_y3_exam_confidence_level * 0.3 +
      signals.bsc_bio_y3_mock_test_performance * 0.2) * 100
  );
  const csir_readiness_score = Math.round(
    (csir_readiness * 0.5 + signals.bsc_bio_y3_exam_confidence_level * 0.3 +
      signals.bsc_bio_y3_mock_test_performance * 0.2) * 100
  );

  const overall_readiness: 'ready' | 'building' | 'not_ready' =
    Math.max(gate_readiness_score, csir_readiness_score) >= 60
      ? 'ready'
      : Math.max(gate_readiness_score, csir_readiness_score) >= 30
      ? 'building'
      : 'not_ready';

  const gate_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.bsc_bio_y3_top_tier_confidence > 0.7
      ? 'top_tier'
      : signals.bsc_bio_y3_exam_confidence_level > 0.7
      ? 'high'
      : signals.bsc_bio_y3_exam_confidence_level > 0.4
      ? 'medium'
      : signals.bsc_bio_y3_exam_confidence_level > 0.2
      ? 'low'
      : 'uncertain';

  const csir_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.bsc_bio_y3_top_tier_confidence > 0.7
      ? 'top_tier'
      : signals.bsc_bio_y3_exam_confidence_level > 0.7
      ? 'high'
      : signals.bsc_bio_y3_exam_confidence_level > 0.4
      ? 'medium'
      : signals.bsc_bio_y3_exam_confidence_level > 0.2
      ? 'low'
      : 'uncertain';

  // Enhanced Analytics: Application Portfolio
  const portfolio_strength_score = Math.round(
    (signals.bsc_bio_y3_portfolio_strength * 0.4 +
      (signals.bsc_bio_y3_research_portfolio + signals.bsc_bio_y3_lab_experimental_portfolio +
        signals.bsc_bio_y3_bioinformatics_portfolio + signals.bsc_bio_y3_industry_portfolio) / 4 * 0.3 +
      signals.bsc_bio_y3_coding_proficiency * 0.3) * 100
  );

  const portfolio_band: 'strong' | 'moderate' | 'weak' =
    portfolio_strength_score >= 70
      ? 'strong'
      : portfolio_strength_score >= 40
      ? 'moderate'
      : 'weak';

  const project_types: string[] = [];
  if (signals.bsc_bio_y3_research_portfolio > 0.5) project_types.push('Research');
  if (signals.bsc_bio_y3_lab_experimental_portfolio > 0.5) project_types.push('Lab/Experimental');
  if (signals.bsc_bio_y3_bioinformatics_portfolio > 0.5) project_types.push('Bioinformatics');
  if (signals.bsc_bio_y3_industry_portfolio > 0.5) project_types.push('Industry/Internship');

  const skill_gaps: string[] = [];
  if (signals.bsc_bio_y3_coding_proficiency < 0.4) skill_gaps.push('Coding/Programming');
  if (signals.bsc_bio_y3_research_experience_depth < 0.4) skill_gaps.push('Research Experience');
  if (signals.bsc_bio_y3_internship_experience < 0.4) skill_gaps.push('Industry Experience');

  // Enhanced Analytics: Financial Feasibility Analysis
  const pg_financial_feasibility: 'feasible' | 'challenging' | 'not_feasible' =
    financial_feasibility_score >= 60
      ? 'feasible'
      : financial_feasibility_score >= 40
      ? 'challenging'
      : 'not_feasible';

  const loan_impact: 'none' | 'low' | 'medium' | 'high' =
    signals.bsc_bio_y3_loan_burden_comfort > 0.7
      ? 'none'
      : signals.bsc_bio_y3_loan_burden_comfort > 0.5
      ? 'low'
      : signals.bsc_bio_y3_loan_burden_comfort > 0.3
      ? 'medium'
      : 'high';

  const income_urgency_level: 'very_high' | 'high' | 'medium' | 'low' =
    signals.bsc_bio_y3_very_high_income_urgency > 0.7 || signals.bsc_bio_y3_income_urgency > 0.8
      ? 'very_high'
      : signals.bsc_bio_y3_income_urgency > 0.6
      ? 'high'
      : signals.bsc_bio_y3_income_urgency > 0.4
      ? 'medium'
      : 'low';

  const family_support_level: 'high' | 'medium' | 'low' | 'none' =
    signals.bsc_bio_y3_high_financial_support > 0.7
      ? 'high'
      : signals.bsc_bio_y3_moderate_financial_support > 0.5
      ? 'medium'
      : signals.bsc_bio_y3_low_financial_support > 0.3
      ? 'low'
      : 'none';

  const risk_tolerance: 'high' | 'medium' | 'low' =
    signals.bsc_bio_y3_financial_risk_tolerance > 0.7
      ? 'high'
      : signals.bsc_bio_y3_financial_risk_tolerance > 0.4
      ? 'medium'
      : 'low';

  // Enhanced Analytics: Decision Clarity Analysis
  const clarity_score = decision_confidence_score;
  const clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear' =
    clarity_score >= 70
      ? 'very_clear'
      : clarity_score >= 40
      ? 'somewhat_clear'
      : 'unclear';

  const primary_worries: string[] = [];
  if (signals.bsc_bio_y3_exam_failure_worry > 0.5) primary_worries.push('Exam Failure');
  if (signals.bsc_bio_y3_financial_worry > 0.5) primary_worries.push('Financial Constraints');
  if (signals.bsc_bio_y3_wrong_choice_worry > 0.5) primary_worries.push('Wrong Career Choice');
  if (signals.bsc_bio_y3_time_waste_worry > 0.5) primary_worries.push('Wasting Time');
  if (signals.bsc_bio_y3_comparison_anxiety > 0.5) primary_worries.push('Comparison with Peers');

  const time_pressure_level: 'low' | 'medium' | 'high' | 'very_high' =
    signals.bsc_bio_y3_very_high_time_pressure > 0.7 || signals.bsc_bio_y3_time_pressure > 0.8
      ? 'very_high'
      : signals.bsc_bio_y3_time_pressure > 0.6
      ? 'high'
      : signals.bsc_bio_y3_time_pressure > 0.4
      ? 'medium'
      : 'low';

  const decision_paralysis_level: 'low' | 'medium' | 'high' =
    signals.bsc_bio_y3_high_decision_paralysis > 0.7 || signals.bsc_bio_y3_decision_paralysis > 0.7
      ? 'high'
      : signals.bsc_bio_y3_decision_paralysis > 0.4
      ? 'medium'
      : 'low';

  const support_system_strength: 'strong' | 'medium' | 'weak' =
    signals.bsc_bio_y3_support_system_strength > 0.7
      ? 'strong'
      : signals.bsc_bio_y3_support_system_strength > 0.4
      ? 'medium'
      : 'weak';

  return {
    specialization_clarity_score,
    competitive_readiness_score,
    financial_feasibility_score,
    career_commitment_score,
    application_readiness_score,
    research_vs_industry_clarity_score,
    geographic_flexibility_score,
    decision_confidence_score,
    specialization_clarity_band,
    competitive_readiness_band,
    financial_feasibility_band,
    career_commitment_band,
    application_readiness_band,
    research_vs_industry_band,
    decision_confidence_band,
    gate_csir_readiness: {
      gate_readiness_score,
      csir_readiness_score,
      overall_readiness,
      gate_confidence_tier,
      csir_confidence_tier,
    },
    application_portfolio: {
      portfolio_strength_score,
      portfolio_band,
      project_types,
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
 * Compute primary analytics (8 cards)
 */
function computePrimaryAnalytics(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics {
  return {
    specialization_clarity: generateSpecializationClarity(signals, indices),
    competitive_exam_readiness: generateCompetitiveExamReadiness(signals, indices),
    financial_reality: generateFinancialReality(signals, indices),
    career_commitment: generateCareerCommitment(signals, indices),
    application_readiness: generateApplicationReadiness(signals, indices),
    research_vs_industry_clarity: generateResearchVsIndustryClarity(signals, indices),
    geographic_mobility: generateGeographicMobility(signals, indices),
    decision_anxiety: generateDecisionAnxiety(signals, indices),
  };
}

/**
 * Compute enhanced analytics
 */
function computeEnhancedAnalytics(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3EnhancedAnalytics {
  return {
    specialization_roadmap: generateSpecializationRoadmap(signals, indices),
    exam_preparation_timeline: generateExamPreparationTimeline(signals, indices),
    risk_mitigation_plan: generateRiskMitigationPlan(signals, indices),
    career_recommendations: generateCareerRecommendations(signals, indices),
    focus_areas: generateFocusAreas(signals, indices),
  };
}

/**
 * Compute overall confidence score
 */
function computeConfidenceScore(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): number {
  return Math.round(
    (indices.specialization_clarity_score * 0.15 +
      indices.competitive_readiness_score * 0.15 +
      indices.financial_feasibility_score * 0.15 +
      indices.career_commitment_score * 0.15 +
      indices.application_readiness_score * 0.15 +
      indices.research_vs_industry_clarity_score * 0.1 +
      indices.geographic_flexibility_score * 0.05 +
      indices.decision_confidence_score * 0.1) * 0.01
  );
}

// Helper functions for generating primary analytics descriptions
function generateSpecializationClarity(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['specialization_clarity'] {
  const topAreas = [
    { area: 'Molecular Biology & Genetics', affinity: signals.bsc_bio_y3_molecular_biology_affinity },
    { area: 'Biochemistry & Enzymology', affinity: signals.bsc_bio_y3_biochemistry_affinity },
    { area: 'Microbiology & Fermentation', affinity: signals.bsc_bio_y3_microbiology_affinity },
    { area: 'Applied Biotechnology', affinity: signals.bsc_bio_y3_applied_biotech_affinity },
    { area: 'Bioinformatics', affinity: signals.bsc_bio_y3_bioinformatics_affinity },
    { area: 'Environmental Biotechnology', affinity: signals.bsc_bio_y3_environmental_biotech_affinity },
  ]
    .sort((a, b) => b.affinity - a.affinity)
    .slice(0, 3)
    .map(a => ({ area: a.area, affinity: Math.round(a.affinity * 100) }));

  const researchVsIndustry =
    signals.bsc_bio_y3_research_vs_industry_clarity > 0.7
      ? 'Clear preference for research'
      : signals.bsc_bio_y3_research_vs_industry_clarity > 0.3
      ? 'Somewhat clear preference'
      : 'Unclear between research and industry';

  return {
    clarity_level: indices.specialization_clarity_band === 'very_clear'
      ? 'Very clear specialization direction'
      : indices.specialization_clarity_band === 'somewhat_clear'
      ? 'Emerging specialization interests'
      : 'Exploring different areas',
    top_areas: topAreas,
    research_vs_industry: researchVsIndustry,
    description: `Your specialization clarity is ${indices.specialization_clarity_band}, with top interests in ${topAreas.map(a => a.area).join(', ')}.`,
  };
}

function generateCompetitiveExamReadiness(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['competitive_exam_readiness'] {
  const gateStatus =
    signals.bsc_bio_y3_gate_early_prep > 0.5
      ? 'Early preparation started'
      : signals.bsc_bio_y3_gate_medium_prep > 0.5
      ? 'Medium preparation'
      : signals.bsc_bio_y3_gate_late_prep > 0.5
      ? 'Late preparation'
      : 'Not started';

  const csirStatus =
    signals.bsc_bio_y3_csir_early_prep > 0.5
      ? 'Early preparation started'
      : signals.bsc_bio_y3_csir_medium_prep > 0.5
      ? 'Medium preparation'
      : 'Not started';

  return {
    readiness_level: indices.competitive_readiness_band,
    gate_status: gateStatus,
    csir_status: csirStatus,
    confidence_level: indices.gate_csir_readiness.gate_confidence_tier === 'top_tier' || indices.gate_csir_readiness.csir_confidence_tier === 'top_tier'
      ? 'Very confident'
      : indices.gate_csir_readiness.gate_confidence_tier === 'high' || indices.gate_csir_readiness.csir_confidence_tier === 'high'
      ? 'Confident'
      : 'Uncertain',
    description: `Your competitive exam readiness is ${indices.competitive_readiness_band}, with ${gateStatus.toLowerCase()} for GATE and ${csirStatus.toLowerCase()} for CSIR-NET.`,
  };
}

function generateFinancialReality(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['financial_reality'] {
  return {
    feasibility_level: indices.financial_feasibility_band,
    family_support: indices.financial_feasibility_analysis.family_support_level === 'high'
      ? 'Strong family support'
      : indices.financial_feasibility_analysis.family_support_level === 'medium'
      ? 'Moderate family support'
      : indices.financial_feasibility_analysis.family_support_level === 'low'
      ? 'Limited family support'
      : 'No family support',
    income_urgency: indices.financial_feasibility_analysis.income_urgency_level === 'very_high'
      ? 'Very high urgency to earn'
      : indices.financial_feasibility_analysis.income_urgency_level === 'high'
      ? 'High urgency'
      : indices.financial_feasibility_analysis.income_urgency_level === 'medium'
      ? 'Moderate urgency'
      : 'Low urgency',
    loan_comfort: indices.financial_feasibility_analysis.loan_impact === 'none'
      ? 'Comfortable with loans'
      : indices.financial_feasibility_analysis.loan_impact === 'low'
      ? 'Somewhat comfortable'
      : indices.financial_feasibility_analysis.loan_impact === 'medium'
      ? 'Moderate concern'
      : 'High concern about loans',
    description: `Financial feasibility is ${indices.financial_feasibility_band}, with ${indices.financial_feasibility_analysis.family_support_level} family support and ${indices.financial_feasibility_analysis.income_urgency_level} income urgency.`,
  };
}

function generateCareerCommitment(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['career_commitment'] {
  return {
    commitment_level: indices.career_commitment_band,
    identity_strength: signals.bsc_bio_y3_biotechnology_identity_strength > 0.7
      ? 'Strong biotechnology identity'
      : signals.bsc_bio_y3_biotechnology_identity_strength > 0.4
      ? 'Moderate identity'
      : 'Weak identity',
    pivot_openness: signals.bsc_bio_y3_pivot_openness > 0.7
      ? 'Open to pivoting'
      : signals.bsc_bio_y3_pivot_openness > 0.4
      ? 'Somewhat open'
      : 'Resistant to pivoting',
    vision_clarity: signals.bsc_bio_y3_very_clear_vision > 0.7 || signals.bsc_bio_y3_long_term_vision_clarity > 0.7
      ? 'Very clear vision'
      : signals.bsc_bio_y3_long_term_vision_clarity > 0.4
      ? 'Somewhat clear'
      : 'Unclear vision',
    description: `Career commitment is ${indices.career_commitment_band}, with ${signals.bsc_bio_y3_biotechnology_identity_strength > 0.7 ? 'strong' : 'moderate'} biotechnology identity.`,
  };
}

function generateApplicationReadiness(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['application_readiness'] {
  const skillGaps: string[] = [];
  if (signals.bsc_bio_y3_coding_proficiency < 0.4) skillGaps.push('Coding');
  if (signals.bsc_bio_y3_research_experience_depth < 0.4) skillGaps.push('Research Experience');
  if (signals.bsc_bio_y3_internship_experience < 0.4) skillGaps.push('Industry Experience');
  if (signals.bsc_bio_y3_portfolio_strength < 0.4) skillGaps.push('Portfolio Projects');

  return {
    readiness_level: indices.application_readiness_band,
    portfolio_strength: indices.application_portfolio.portfolio_band === 'strong'
      ? 'Strong portfolio'
      : indices.application_portfolio.portfolio_band === 'moderate'
      ? 'Moderate portfolio'
      : 'Weak portfolio',
    skill_gaps: skillGaps.length > 0 ? skillGaps : ['Continue building'],
    experience_depth: signals.bsc_bio_y3_research_experience_depth > 0.7
      ? 'Deep research experience'
      : signals.bsc_bio_y3_research_experience_depth > 0.4
      ? 'Moderate research experience'
      : 'Limited research experience',
    description: `Application readiness is ${indices.application_readiness_band}, with ${indices.application_portfolio.portfolio_band} portfolio and ${skillGaps.length > 0 ? 'gaps in ' + skillGaps.join(', ') : 'ongoing development'}.`,
  };
}

function generateResearchVsIndustryClarity(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['research_vs_industry_clarity'] {
  const workEnvPreference =
    signals.bsc_bio_y3_work_env_academic > 0.5
      ? 'Academic environment'
      : signals.bsc_bio_y3_work_env_industry_rd > 0.5
      ? 'Industry R&D'
      : signals.bsc_bio_y3_work_env_startup > 0.5
      ? 'Startup environment'
      : signals.bsc_bio_y3_work_env_teaching > 0.5
      ? 'Teaching environment'
      : 'Unclear preference';

  return {
    clarity_level: indices.research_vs_industry_band === 'research' || indices.research_vs_industry_band === 'industry'
      ? 'Clear preference'
      : indices.research_vs_industry_band === 'research_leaning' || indices.research_vs_industry_band === 'industry_leaning'
      ? 'Leaning toward one'
      : 'Unclear',
    preference: indices.research_vs_industry_band,
    work_env_preference: workEnvPreference,
    phd_interest: signals.bsc_bio_y3_phd_interest_clarity > 0.7
      ? 'Strong PhD interest'
      : signals.bsc_bio_y3_phd_interest_clarity > 0.4
      ? 'Moderate interest'
      : 'Low or unclear interest',
    description: `Research vs industry clarity is ${indices.research_vs_industry_band}, with preference for ${workEnvPreference.toLowerCase()}.`,
  };
}

function generateGeographicMobility(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['geographic_mobility'] {
  const cityPreferences: string[] = [];
  // Note: City preferences would come from signals if we had specific city signals
  // For now, we'll use a generic approach

  return {
    mobility_level: signals.bsc_bio_y3_very_high_mobility > 0.7
      ? 'Very high mobility'
      : signals.bsc_bio_y3_high_mobility > 0.5
      ? 'High mobility'
      : signals.bsc_bio_y3_moderate_mobility > 0.5
      ? 'Moderate mobility'
      : 'Low mobility',
    metro_necessity: signals.bsc_bio_y3_metro_necessity > 0.7
      ? 'Must be in metro'
      : signals.bsc_bio_y3_metro_necessity > 0.4
      ? 'Prefer metro'
      : 'Flexible on location',
    location_constraints: signals.bsc_bio_y3_location_constraints > 0.7
      ? 'High constraints'
      : signals.bsc_bio_y3_location_constraints > 0.4
      ? 'Moderate constraints'
      : 'Low constraints',
    city_preferences: cityPreferences.length > 0 ? cityPreferences : ['Flexible'],
    description: `Geographic mobility is ${signals.bsc_bio_y3_very_high_mobility > 0.7 ? 'very high' : signals.bsc_bio_y3_high_mobility > 0.5 ? 'high' : 'moderate'}, with ${signals.bsc_bio_y3_metro_necessity > 0.7 ? 'strong' : 'moderate'} metro preference.`,
  };
}

function generateDecisionAnxiety(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3PrimaryAnalytics['decision_anxiety'] {
  const primaryWorries: string[] = [];
  if (signals.bsc_bio_y3_exam_failure_worry > 0.5) primaryWorries.push('Exam Failure');
  if (signals.bsc_bio_y3_financial_worry > 0.5) primaryWorries.push('Financial Constraints');
  if (signals.bsc_bio_y3_wrong_choice_worry > 0.5) primaryWorries.push('Wrong Career Choice');
  if (signals.bsc_bio_y3_time_waste_worry > 0.5) primaryWorries.push('Wasting Time');
  if (signals.bsc_bio_y3_comparison_anxiety > 0.5) primaryWorries.push('Comparison with Peers');

  return {
    anxiety_level: indices.decision_confidence_band === 'high'
      ? 'Low anxiety'
      : indices.decision_confidence_band === 'medium'
      ? 'Moderate anxiety'
      : 'High anxiety',
    primary_worries: primaryWorries.length > 0 ? primaryWorries : ['General uncertainty'],
    time_pressure: indices.decision_clarity_analysis.time_pressure_level,
    decision_paralysis: indices.decision_clarity_analysis.decision_paralysis_level === 'high'
      ? 'High paralysis'
      : indices.decision_clarity_analysis.decision_paralysis_level === 'medium'
      ? 'Moderate paralysis'
      : 'Low paralysis',
    support_system: indices.decision_clarity_analysis.support_system_strength === 'strong'
      ? 'Strong support'
      : indices.decision_clarity_analysis.support_system_strength === 'medium'
      ? 'Moderate support'
      : 'Weak support',
    description: `Decision anxiety is ${indices.decision_confidence_band}, with primary worries about ${primaryWorries.length > 0 ? primaryWorries.join(', ') : 'uncertainty'}.`,
  };
}

// Enhanced analytics generators
function generateSpecializationRoadmap(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3EnhancedAnalytics['specialization_roadmap'] {
  return {
    if_molecular_biology: [
      'Focus on molecular mechanisms and pathways',
      'Build strong foundation in genetics',
      'Consider research-oriented M.Sc programs',
      'Develop lab skills in molecular techniques',
    ],
    if_biochemistry: [
      'Deepen understanding of enzyme kinetics',
      'Build expertise in metabolic pathways',
      'Consider biochemistry or biotechnology M.Sc',
      'Develop analytical chemistry skills',
    ],
    if_microbiology: [
      'Gain expertise in fermentation processes',
      'Build skills in microbial culture',
      'Consider microbiology or industrial biotechnology',
      'Network with pharma/biotech companies',
    ],
    if_applied_biotech: [
      'Gain industry exposure through internships',
      'Build practical lab and process skills',
      'Consider applied M.Sc or industry jobs',
      'Network with biotech professionals',
    ],
    if_bioinformatics: [
      'Strengthen programming skills (Python, R)',
      'Learn bioinformatics tools and databases',
      'Consider computational biology programs',
      'Build portfolio of computational projects',
    ],
  };
}

function generateExamPreparationTimeline(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3EnhancedAnalytics['exam_preparation_timeline'] {
  return {
    for_gate: {
      topics: ['Biochemistry', 'Molecular Biology', 'Microbiology', 'Biotechnology', 'Cell Biology'],
      timeline: indices.competitive_readiness_score >= 70 ? '4-6 months' : '8-10 months',
    },
    for_csir_net: {
      topics: ['Life Sciences', 'Molecular Biology', 'Biochemistry', 'Cell Biology', 'Genetics'],
      timeline: indices.competitive_readiness_score >= 70 ? '4-6 months' : '8-10 months',
    },
  };
}

function generateRiskMitigationPlan(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3EnhancedAnalytics['risk_mitigation_plan'] {
  const backupPlans: string[] = [];
  
  if (indices.financial_feasibility_band === 'not_feasible') {
    backupPlans.push('Consider job options after B.Sc');
    backupPlans.push('Explore part-time M.Sc programs');
  }
  
  if (indices.competitive_readiness_band === 'not_ready') {
    backupPlans.push('Consider direct job applications');
    backupPlans.push('Explore industry internships');
  }
  
  if (indices.career_commitment_band === 'low_commitment') {
    backupPlans.push('Explore alternative career paths');
    backupPlans.push('Consider skill-building programs');
  }

  return {
    risk_no_top_program: indices.competitive_readiness_band === 'not_ready'
      ? 'Focus on building exam preparation, consider retaking exams, or explore direct job options'
      : 'Continue preparation and consider backup programs',
    risk_phd_struggles: signals.bsc_bio_y3_research_experience_depth < 0.4
      ? 'Build research experience through projects, consider M.Sc first before PhD'
      : 'Continue building research skills and network',
    risk_no_jobs: indices.application_readiness_band === 'not_ready'
      ? 'Build portfolio, gain internships, develop industry-relevant skills'
      : 'Continue skill development and networking',
    backup_plans: backupPlans.length > 0 ? backupPlans : ['Continue current path with adjustments'],
  };
}

function generateCareerRecommendations(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3EnhancedAnalytics['career_recommendations'] {
  const recommendations: BScBioY3EnhancedAnalytics['career_recommendations'] = [];

  // M.Sc/PhD Path
  if (indices.research_vs_industry_band === 'research' || indices.research_vs_industry_band === 'research_leaning') {
    const alignmentScore = (signals.bsc_bio_y3_research_interest_intensity * 0.4 +
      signals.bsc_bio_y3_phd_interest_clarity * 0.3 +
      signals.bsc_bio_y3_research_project_experience * 0.3) * 100;
    const feasibilityScore = (indices.financial_feasibility_score * 0.5 +
      indices.competitive_readiness_score * 0.5);
    const financialFeasibility = indices.financial_feasibility_score;

    recommendations.push({
      path: 'M.Sc/PhD in Biotechnology',
      overall_score: Math.round((alignmentScore * 0.4 + feasibilityScore * 0.4 + financialFeasibility * 0.2) * 0.01),
      alignment_score: Math.round(alignmentScore),
      feasibility_score: Math.round(feasibilityScore),
      financial_feasibility: financialFeasibility,
      rationale: {
        strengths: [
          'Strong research interest',
          'Good research experience',
          'Clear academic path',
        ],
        considerations: [
          `Financial feasibility: ${indices.financial_feasibility_band}`,
          `Competitive readiness: ${indices.competitive_readiness_band}`,
        ],
      },
    });
  }

  // Industry Job Path
  if (indices.research_vs_industry_band === 'industry' || indices.research_vs_industry_band === 'industry_leaning') {
    const alignmentScore = (signals.bsc_bio_y3_industry_job_interest * 0.4 +
      signals.bsc_bio_y3_industry_application_interest * 0.3 +
      signals.bsc_bio_y3_internship_experience * 0.3) * 100;
    const feasibilityScore = (indices.application_readiness_score * 0.6 +
      indices.geographic_flexibility_score * 0.4);
    const financialFeasibility = 100 - (indices.financial_feasibility_analysis.income_urgency_level === 'very_high' ? 20 : indices.financial_feasibility_analysis.income_urgency_level === 'high' ? 10 : 0);

    recommendations.push({
      path: 'Industry Job in Biotechnology',
      overall_score: Math.round((alignmentScore * 0.4 + feasibilityScore * 0.4 + financialFeasibility * 0.2) * 0.01),
      alignment_score: Math.round(alignmentScore),
      feasibility_score: Math.round(feasibilityScore),
      financial_feasibility: financialFeasibility,
      rationale: {
        strengths: [
          'Strong industry interest',
          'Good application readiness',
          'Financial independence',
        ],
        considerations: [
          `Application readiness: ${indices.application_readiness_band}`,
          `Geographic flexibility: ${indices.geographic_flexibility_score}`,
        ],
      },
    });
  }

  // Balanced Path
  if (indices.research_vs_industry_band === 'unclear') {
    recommendations.push({
      path: 'Explore Both Paths',
      overall_score: Math.round((indices.specialization_clarity_score * 0.3 +
        indices.application_readiness_score * 0.3 +
        indices.competitive_readiness_score * 0.2 +
        indices.financial_feasibility_score * 0.2) * 0.01),
      alignment_score: Math.round((indices.specialization_clarity_score + indices.application_readiness_score) / 2),
      feasibility_score: Math.round((indices.competitive_readiness_score + indices.financial_feasibility_score) / 2),
      financial_feasibility: indices.financial_feasibility_score,
      rationale: {
        strengths: [
          'Flexibility to explore',
          'Multiple options available',
        ],
        considerations: [
          'Need to clarify research vs industry preference',
          'Consider gaining experience in both areas',
        ],
      },
    });
  }

  return recommendations.sort((a, b) => b.overall_score - a.overall_score);
}

function generateFocusAreas(
  signals: BScBioY3Signals,
  indices: BScBioY3Indices
): BScBioY3EnhancedAnalytics['focus_areas'] {
  const focusAreas: BScBioY3EnhancedAnalytics['focus_areas'] = [];

  // Exam Preparation
  if (indices.competitive_readiness_band === 'not_ready' || indices.competitive_readiness_band === 'building') {
    focusAreas.push({
      area: 'Competitive Exam Preparation',
      priority: indices.competitive_readiness_band === 'not_ready' ? 'high' : 'medium',
      rationale: `Your exam readiness is ${indices.competitive_readiness_band}, requiring focused preparation.`,
      action_items: [
        'Create study schedule',
        'Take mock tests regularly',
        'Focus on weak areas',
        'Join study groups',
      ],
    });
  }

  // Portfolio Building
  if (indices.application_readiness_band === 'not_ready' || indices.application_readiness_band === 'building') {
    focusAreas.push({
      area: 'Portfolio & Skill Building',
      priority: indices.application_readiness_band === 'not_ready' ? 'high' : 'medium',
      rationale: `Application readiness is ${indices.application_readiness_band}, need to build portfolio.`,
      action_items: [
        'Complete research projects',
        'Build coding skills',
        'Gain internship experience',
        'Create project portfolio',
      ],
    });
  }

  // Financial Planning
  if (indices.financial_feasibility_band === 'not_feasible' || indices.financial_feasibility_band === 'challenging') {
    focusAreas.push({
      area: 'Financial Planning',
      priority: indices.financial_feasibility_band === 'not_feasible' ? 'high' : 'medium',
      rationale: `Financial feasibility is ${indices.financial_feasibility_band}, need financial planning.`,
      action_items: [
        'Explore scholarship options',
        'Research loan programs',
        'Consider part-time work',
        'Plan for stipend-based programs',
      ],
    });
  }

  // Decision Clarity
  if (indices.decision_confidence_band === 'low' || indices.decision_confidence_band === 'medium') {
    focusAreas.push({
      area: 'Decision Clarity & Support',
      priority: indices.decision_confidence_band === 'low' ? 'high' : 'medium',
      rationale: `Decision confidence is ${indices.decision_confidence_band}, need clarity.`,
      action_items: [
        'Seek mentorship',
        'Talk to professionals',
        'Research career paths',
        'Build support network',
      ],
    });
  }

  return focusAreas;
}

