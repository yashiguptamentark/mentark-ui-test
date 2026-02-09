/**
 * B.Sc Biology Year 3 Analytics Engine
 * Computes analytics for third-year biology students
 * Focus: Decision Clarity, Financial Reality, Competitive Readiness, Application Readiness
 * Mirrors B.Sc Chemistry Y3 structure with Biology-specific specializations and exams (GATE Life Sciences, CSIR-NET)
 */

export interface BScBiologyY3Signals {
  // S1: Subject Specialization Clarity (Biology-specific)
  molecular_biology_specialization_interest: number;
  genetics_specialization_interest: number;
  ecology_specialization_interest: number;
  microbiology_specialization_interest: number;
  specialization_clarity_high: number;
  specialization_clarity_medium: number;
  specialization_clarity_low: number;
  subject_fatigue: number;
  biology_commitment_high: number;
  biology_commitment_medium: number;
  biology_commitment_low: number;

  // S2: Competitive Exam Readiness (GATE Life Sciences, CSIR-NET)
  gate_life_sciences_prep_early: number;
  gate_life_sciences_prep_medium: number;
  gate_life_sciences_prep_late: number;
  gate_life_sciences_prep_not_started: number;
  gate_life_sciences_not_considering: number;
  csir_net_prep_early: number;
  csir_net_prep_medium: number;
  csir_net_prep_late: number;
  csir_net_prep_not_started: number;
  csir_net_not_considering: number;
  gate_life_sciences_confidence_top_tier: number;
  gate_life_sciences_confidence_high: number;
  gate_life_sciences_confidence_medium: number;
  gate_life_sciences_confidence_low: number;
  csir_net_confidence_top_tier: number;
  csir_net_confidence_high: number;
  csir_net_confidence_medium: number;
  csir_net_confidence_low: number;
  exam_prep_manageable: number;
  exam_prep_challenging: number;
  exam_prep_overwhelming: number;

  // S3: Financial Reality & Constraints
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
  financial_risk_tolerance_high: number;
  financial_risk_tolerance_medium: number;
  financial_risk_tolerance_low: number;

  // S4: Career Commitment & Identity
  biology_commitment_very_high: number;
  biology_commitment_conditional: number;
  pivot_data_science_openness: number;
  pivot_tech_openness: number;
  pivot_pharma_industry_openness: number;
  pivot_teaching_openness: number;
  pivot_resistance: number;
  biology_identity_pride_high: number;
  biology_identity_pride_medium: number;
  biology_identity_pride_low: number;
  vision_research: number;
  vision_industry_rd: number;
  vision_pharma: number;
  vision_teaching: number;
  vision_unclear: number;

  // S5: Application Readiness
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
  research_experience_yes: number;
  research_exposure_medium: number;
  research_exposure_none: number;
  skill_coding: number;
  skill_data_analysis: number;
  skill_scientific_writing: number;
  skill_lab_techniques: number;
  application_readiness_high: number;
  application_readiness_medium: number;
  application_readiness_low: number;

  // S6: Research vs Industry Clarity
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
  research_vs_industry_research: number;
  research_vs_industry_industry: number;
  research_vs_industry_unclear: number;

  // S7: Geographic & Mobility
  mobility_very_high: number;
  mobility_high: number;
  mobility_medium: number;
  mobility_low: number;
  location_constraint_none: number;
  location_constraint_low: number;
  location_constraint_high: number;

  // S8: Year 3 Academic Signals (from migration 081)
  crispr_gene_editing_understanding: number;
  gene_therapy_application_readiness: number;
  research_design_biology: number;
  statistical_analysis_comfort: number;
  bioinformatics_tool_proficiency: number;
  multi_omics_integration: number;
  publication_readiness_biology: number;
  scientific_collaboration_readiness: number;
  biotech_application_integration: number;
  career_specialization_clarity: number;
  biological_systems_integration: number;
  grant_writing_potential: number;
}

export interface BScBiologyY3Indices {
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
  gate_csir_readiness: {
    gate_readiness_score: number;
    csir_readiness_score: number;
    overall_readiness: 'ready' | 'building' | 'not_ready';
    gate_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
    csir_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain';
  };

  application_portfolio: {
    portfolio_strength_score: number;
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
    clarity_score: number;
    clarity_band: 'very_clear' | 'somewhat_clear' | 'unclear';
    primary_worries: string[];
    support_system_strength: 'strong' | 'medium' | 'weak';
  };
}

export interface BScBiologyY3Analytics {
  // Primary Analytics (8 Cards)
  specialization_clarity: string;
  competitive_exam_readiness: string;
  financial_reality: string;
  career_commitment: string;
  application_readiness: string;
  research_vs_industry_clarity: string;
  geographic_mobility: string;
  decision_anxiety: string;

  // Enhanced Analytics
  gate_csir_readiness: BScBiologyY3Indices['gate_csir_readiness'];
  application_portfolio: BScBiologyY3Indices['application_portfolio'];
  financial_feasibility: BScBiologyY3Indices['financial_feasibility_analysis'];
  decision_clarity: BScBiologyY3Indices['decision_clarity_analysis'];

  // Path Recommendations
  recommended_paths: Array<{
    path_id: string;
    path_name: string;
    fit_score: number;
    feasibility_score: number;
    confidence: 'high' | 'medium' | 'low';
    description: string;
  }>;

  // Internal
  signals: BScBiologyY3Signals;
  indices: BScBiologyY3Indices;
  confidence_score: number;
}

/**
 * Compute Year-3 indices from signals
 */
export function computeBScBiologyY3Indices(signals: BScBiologyY3Signals): BScBiologyY3Indices {
  // 1. Specialization Clarity Score
  const specialization_clarity_score = Math.round(
    (signals.specialization_clarity_high * 0.4 +
      signals.specialization_clarity_medium * 0.3 +
      signals.specialization_clarity_low * 0.2 +
      signals.career_specialization_clarity * 0.05 +
      (1 - signals.subject_fatigue) * 0.05) *
      100
  );

  const specialization_clarity_band: BScBiologyY3Indices['specialization_clarity_band'] =
    specialization_clarity_score >= 70 ? 'very_clear' :
    specialization_clarity_score >= 40 ? 'somewhat_clear' : 'unclear';

  // 2. Competitive Readiness Score (GATE Life Sciences, CSIR-NET)
  const gate_readiness = signals.gate_life_sciences_prep_early * 0.4 + signals.gate_life_sciences_prep_medium * 0.3 +
    signals.gate_life_sciences_prep_late * 0.2 + signals.gate_life_sciences_prep_not_started * 0.1;
  const csir_readiness = signals.csir_net_prep_early * 0.4 + signals.csir_net_prep_medium * 0.3 +
    signals.csir_net_prep_late * 0.2 + signals.csir_net_prep_not_started * 0.1;
  const exam_confidence = (signals.gate_life_sciences_confidence_top_tier + signals.gate_life_sciences_confidence_high +
    signals.csir_net_confidence_top_tier + signals.csir_net_confidence_high) / 4;

  const competitive_readiness_score = Math.round(
    (Math.max(gate_readiness, csir_readiness) * 0.5 + exam_confidence * 0.5) * 100
  );

  const competitive_readiness_band: BScBiologyY3Indices['competitive_readiness_band'] =
    competitive_readiness_score >= 60 ? 'ready' :
    competitive_readiness_score >= 30 ? 'building' : 'not_ready';

  // 3. Financial Feasibility Score
  const family_support = signals.pg_support_high * 0.4 + signals.pg_support_medium * 0.3 +
    signals.pg_support_low * 0.2 + signals.pg_support_none * 0.1;
  const loan_impact_score = signals.loan_burden_none * 0.4 + signals.loan_burden_low * 0.3 +
    signals.loan_burden_medium * 0.2 + signals.loan_burden_high * 0.1;
  const income_urgency = signals.income_urgency_low * 0.4 + signals.income_urgency_medium * 0.3 +
    signals.income_urgency_high * 0.2 + signals.income_urgency_very_high * 0.1;

  const financial_feasibility_score = Math.round(
    (family_support * 0.4 + (1 - loan_impact_score) * 0.3 + (1 - income_urgency) * 0.3) * 100
  );

  const financial_feasibility_band: BScBiologyY3Indices['financial_feasibility_band'] =
    financial_feasibility_score >= 60 ? 'feasible' :
    financial_feasibility_score >= 40 ? 'challenging' : 'not_feasible';

  // 4. Career Commitment Score
  const commitment_level = signals.biology_commitment_very_high * 0.4 +
    signals.biology_commitment_high * 0.3 + signals.biology_commitment_medium * 0.2 +
    signals.biology_commitment_low * 0.1;
  const biology_identity = signals.biology_identity_pride_high * 0.4 +
    signals.biology_identity_pride_medium * 0.3 + signals.biology_identity_pride_low * 0.2;
  const pivot_resistance = signals.pivot_resistance * 0.3;

  const career_commitment_score = Math.round(
    (commitment_level * 0.4 + biology_identity * 0.4 + pivot_resistance * 0.2) * 100
  );

  const career_commitment_band: BScBiologyY3Indices['career_commitment_band'] =
    career_commitment_score >= 70 ? 'very_committed' :
    career_commitment_score >= 50 ? 'committed' :
    career_commitment_score >= 30 ? 'exploring' : 'low_commitment';

  // 5. Application Readiness Score
  const portfolio_strength = signals.portfolio_strength_high * 0.4 +
    signals.portfolio_strength_medium * 0.3 + signals.portfolio_strength_low * 0.2;
  const coding_skills = signals.coding_proficiency_high * 0.4 + signals.coding_proficiency_medium * 0.3 +
    signals.coding_proficiency_low * 0.2 + signals.coding_proficiency_none * 0.1;
  const research_experience = signals.research_experience_yes * 0.4 +
    signals.research_exposure_medium * 0.3 + signals.research_exposure_none * 0.2;
  const internship_experience = signals.internship_experience_yes * 0.3 +
    signals.internship_attempted * 0.2 + signals.internship_planned * 0.1;
  const publication_readiness = signals.publication_readiness_biology * 0.15;

  const application_readiness_score = Math.round(
    (portfolio_strength * 0.25 + coding_skills * 0.25 + research_experience * 0.2 +
      internship_experience * 0.15 + publication_readiness * 0.15) * 100
  );

  const application_readiness_band: BScBiologyY3Indices['application_readiness_band'] =
    application_readiness_score >= 60 ? 'ready' :
    application_readiness_score >= 30 ? 'building' : 'not_ready';

  // 6. Research vs Industry Clarity
  const research_preference = signals.research_interest_very_high * 0.3 +
    signals.research_interest_high * 0.25 + signals.research_interest_medium * 0.2;
  const industry_preference = signals.industry_interest_very_high * 0.3 +
    signals.industry_interest_high * 0.25 + signals.industry_interest_medium * 0.2;
  const research_vs_industry_diff = Math.abs(research_preference - industry_preference);

  const research_vs_industry_clarity = Math.round(
    (research_vs_industry_diff * 0.6 +
      (signals.research_vs_industry_research + signals.research_vs_industry_industry) * 0.4) * 100
  );

  const research_vs_industry_band: BScBiologyY3Indices['research_vs_industry_band'] =
    signals.research_vs_industry_research > 0.5 ? 'research' :
    signals.research_vs_industry_industry > 0.5 ? 'industry' : 'unclear';

  // 7. Geographic Flexibility Score
  const mobility_score = signals.mobility_very_high * 0.4 + signals.mobility_high * 0.3 +
    signals.mobility_medium * 0.2 + signals.mobility_low * 0.1;
  const location_constraints = signals.location_constraint_none * 0.4 +
    signals.location_constraint_low * 0.3 + signals.location_constraint_high * 0.2;

  const geographic_flexibility_score = Math.round(
    (mobility_score * 0.6 + (1 - location_constraints) * 0.4) * 100
  );

  // 8. Decision Confidence Score
  const decision_clarity = signals.specialization_clarity_high * 0.4 +
    signals.specialization_clarity_medium * 0.3 + signals.specialization_clarity_low * 0.2;
  const support_system = signals.pg_support_high * 0.3 + signals.pg_support_medium * 0.3 +
    signals.pg_support_low * 0.2;

  const decision_confidence_score = Math.round(
    (decision_clarity * 0.5 + support_system * 0.3 + (1 - signals.subject_fatigue) * 0.2) * 100
  );

  const decision_confidence_band: BScBiologyY3Indices['decision_confidence_band'] =
    decision_confidence_score >= 70 ? 'high' :
    decision_confidence_score >= 40 ? 'medium' : 'low';

  // Enhanced Analytics: GATE/CSIR-NET Readiness
  const gate_readiness_score = Math.round(
    (gate_readiness * 0.5 + exam_confidence * 0.5) * 100
  );

  const csir_readiness_score = Math.round(
    (csir_readiness * 0.5 + exam_confidence * 0.5) * 100
  );

  const overall_readiness: 'ready' | 'building' | 'not_ready' =
    Math.max(gate_readiness_score, csir_readiness_score) >= 60 ? 'ready' :
    Math.max(gate_readiness_score, csir_readiness_score) >= 30 ? 'building' : 'not_ready';

  const gate_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.gate_life_sciences_confidence_top_tier > 0.5 ? 'top_tier' :
    signals.gate_life_sciences_confidence_high > 0.5 ? 'high' :
    signals.gate_life_sciences_confidence_medium > 0.5 ? 'medium' :
    signals.gate_life_sciences_confidence_low > 0.5 ? 'low' : 'uncertain';

  const csir_confidence_tier: 'top_tier' | 'high' | 'medium' | 'low' | 'uncertain' =
    signals.csir_net_confidence_top_tier > 0.5 ? 'top_tier' :
    signals.csir_net_confidence_high > 0.5 ? 'high' :
    signals.csir_net_confidence_medium > 0.5 ? 'medium' :
    signals.csir_net_confidence_low > 0.5 ? 'low' : 'uncertain';

  // Enhanced Analytics: Application Portfolio
  const portfolio_strength_score = Math.round(
    (signals.portfolio_strength_high * 0.4 + signals.portfolio_strength_medium * 0.3 +
      signals.portfolio_strength_low * 0.2) * 100
  );

  const portfolio_band: 'strong' | 'moderate' | 'weak' =
    portfolio_strength_score >= 60 ? 'strong' :
    portfolio_strength_score >= 30 ? 'moderate' : 'weak';

  const project_types: string[] = [];
  if (signals.crispr_gene_editing_understanding > 0.3) project_types.push('gene_editing');
  if (signals.research_design_biology > 0.3) project_types.push('research');
  if (signals.bioinformatics_tool_proficiency > 0.3) project_types.push('bioinformatics');
  if (signals.multi_omics_integration > 0.3) project_types.push('omics_analysis');
  if (signals.biotech_application_integration > 0.3) project_types.push('biotech_applications');

  const skill_gaps: string[] = [];
  if (signals.coding_proficiency_none > 0.5) skill_gaps.push('coding');
  if (signals.research_exposure_none > 0.5) skill_gaps.push('research_experience');
  if (signals.internship_planned === 0 && signals.internship_attempted === 0) skill_gaps.push('industry_exposure');
  if (signals.bioinformatics_tool_proficiency < 0.3) skill_gaps.push('bioinformatics_tools');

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
  const clarity_score = specialization_clarity_score;
  const clarity_band = specialization_clarity_band;

  const primary_worries: string[] = [];
  if (financial_feasibility_score < 50) primary_worries.push('financial_constraints');
  if (competitive_readiness_score < 40) primary_worries.push('exam_preparation');
  if (research_vs_industry_clarity < 50) primary_worries.push('career_direction');
  if (application_readiness_score < 40) primary_worries.push('portfolio_strength');

  const support_system_strength: 'strong' | 'medium' | 'weak' =
    signals.pg_support_high > 0.5 ? 'strong' :
    signals.pg_support_medium > 0.5 ? 'medium' : 'weak';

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
      project_types: project_types.length > 0 ? project_types : ['general_biology'],
      skill_gaps: skill_gaps.length > 0 ? skill_gaps : ['none'],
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
      primary_worries: primary_worries.length > 0 ? primary_worries : ['general_uncertainty'],
      support_system_strength,
    },
  };
}

/**
 * Main analytics computation function
 */
export function computeBScBiologyY3Analytics(
  signals: BScBiologyY3Signals
): BScBiologyY3Analytics {
  const indices = computeBScBiologyY3Indices(signals);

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
    gate_csir_readiness: indices.gate_csir_readiness,
    application_portfolio: indices.application_portfolio,
    financial_feasibility: indices.financial_feasibility_analysis,
    decision_clarity: indices.decision_clarity_analysis,
    recommended_paths,
    signals,
    indices,
    confidence_score,
  };
}

// Helper functions for generating descriptions
function generateSpecializationClarityDescription(
  indices: BScBiologyY3Indices,
  signals: BScBiologyY3Signals
): string {
  if (indices.specialization_clarity_band === 'very_clear') {
    return `Very Clear Specialization (${indices.specialization_clarity_score}/100) - You know your biology focus`;
  } else if (indices.specialization_clarity_band === 'somewhat_clear') {
    return `Somewhat Clear (${indices.specialization_clarity_score}/100) - Your specialization is emerging`;
  } else {
    return `Unclear Specialization (${indices.specialization_clarity_score}/100) - Explore different biology areas`;
  }
}

function generateCompetitiveExamReadinessDescription(indices: BScBiologyY3Indices): string {
  const { gate_csir_readiness, competitive_readiness_band } = indices;
  if (competitive_readiness_band === 'ready') {
    return `Ready for Competitive Exams (${indices.competitive_readiness_score}/100) - GATE Life Sciences: ${gate_csir_readiness.gate_readiness_score}/100, CSIR-NET: ${gate_csir_readiness.csir_readiness_score}/100`;
  } else if (competitive_readiness_band === 'building') {
    return `Building Exam Readiness (${indices.competitive_readiness_score}/100) - Intensify preparation`;
  } else {
    return `Not Ready for Exams (${indices.competitive_readiness_score}/100) - Start preparation now`;
  }
}

function generateFinancialRealityDescription(indices: BScBiologyY3Indices): string {
  const { financial_feasibility_band, financial_feasibility_score } = indices;
  if (financial_feasibility_band === 'feasible') {
    return `Feasible for Postgraduate (${financial_feasibility_score}/100) - Financial support is available`;
  } else if (financial_feasibility_band === 'challenging') {
    return `Challenging Financial Situation (${financial_feasibility_score}/100) - Plan carefully with scholarships`;
  } else {
    return `Financial Constraints (${financial_feasibility_score}/100) - Consider industry jobs or bridge careers`;
  }
}

function generateCareerCommitmentDescription(indices: BScBiologyY3Indices): string {
  const { career_commitment_band, career_commitment_score } = indices;
  if (career_commitment_band === 'very_committed') {
    return `Very Committed to Biology (${career_commitment_score}/100) - Strong biology identity`;
  } else if (career_commitment_band === 'committed') {
    return `Committed to Biology (${career_commitment_score}/100) - Building biology career`;
  } else if (career_commitment_band === 'exploring') {
    return `Exploring Options (${career_commitment_score}/100) - Considering various paths`;
  } else {
    return `Low Commitment (${career_commitment_score}/100) - May consider pivoting`;
  }
}

function generateApplicationReadinessDescription(indices: BScBiologyY3Indices): string {
  const { application_readiness_band, application_readiness_score } = indices;
  if (application_readiness_band === 'ready') {
    return `Application Ready (${application_readiness_score}/100) - Strong portfolio and experience`;
  } else if (application_readiness_band === 'building') {
    return `Building Portfolio (${application_readiness_score}/100) - Focus on projects and internships`;
  } else {
    return `Portfolio Needs Work (${application_readiness_score}/100) - Urgent: Build projects now`;
  }
}

function generateResearchVsIndustryDescription(indices: BScBiologyY3Indices): string {
  const { research_vs_industry_band, research_vs_industry_clarity } = indices;
  if (research_vs_industry_band === 'research') {
    return `Research-Oriented (${research_vs_industry_clarity}/100) - PhD path aligns with interests`;
  } else if (research_vs_industry_band === 'industry') {
    return `Industry-Oriented (${research_vs_industry_clarity}/100) - Industry R&D or pharma aligns`;
  } else {
    return `Unclear Direction (${research_vs_industry_clarity}/100) - Explore both paths`;
  }
}

function generateGeographicMobilityDescription(indices: BScBiologyY3Indices): string {
  const { geographic_flexibility_score } = indices;
  if (geographic_flexibility_score >= 70) {
    return `High Geographic Flexibility (${geographic_flexibility_score}/100) - Open to relocating`;
  } else if (geographic_flexibility_score >= 40) {
    return `Moderate Flexibility (${geographic_flexibility_score}/100) - Some location constraints`;
  } else {
    return `Location Constraints (${geographic_flexibility_score}/100) - Limited geographic mobility`;
  }
}

function generateDecisionAnxietyDescription(indices: BScBiologyY3Indices): string {
  const { decision_confidence_band, decision_confidence_score } = indices;
  if (decision_confidence_band === 'high') {
    return `High Decision Confidence (${decision_confidence_score}/100) - Clear about next steps`;
  } else if (decision_confidence_band === 'medium') {
    return `Moderate Confidence (${decision_confidence_score}/100) - Some uncertainty remains`;
  } else {
    return `Low Decision Confidence (${decision_confidence_score}/100) - Need more clarity and support`;
  }
}

function generatePathRecommendations(
  indices: BScBiologyY3Indices,
  signals: BScBiologyY3Signals
): BScBiologyY3Analytics['recommended_paths'] {
  const paths: BScBiologyY3Analytics['recommended_paths'] = [];

  // M.Sc → PhD (Research Path)
  if (indices.research_vs_industry_band === 'research' && indices.financial_feasibility_band !== 'not_feasible') {
    paths.push({
      path_id: 'msc_phd_research',
      path_name: 'M.Sc → PhD (Research)',
      fit_score: Math.round(indices.research_vs_industry_clarity * 0.6 + indices.specialization_clarity_score * 0.4),
      feasibility_score: Math.round(indices.financial_feasibility_score * 0.6 + indices.competitive_readiness_score * 0.4),
      confidence: indices.research_vs_industry_clarity >= 70 ? 'high' : 'medium',
      description: 'Pursue M.Sc in your specialization, then PhD in research',
    });
  }

  // M.Tech → Industry (Biotechnology)
  if (indices.research_vs_industry_band === 'industry' || indices.financial_feasibility_band === 'challenging') {
    paths.push({
      path_id: 'mtech_industry',
      path_name: 'M.Tech → Industry R&D',
      fit_score: Math.round(indices.career_commitment_score * 0.5 + (100 - indices.research_vs_industry_clarity) * 0.5),
      feasibility_score: Math.round(indices.application_readiness_score * 0.5 + indices.financial_feasibility_score * 0.5),
      confidence: indices.application_readiness_score >= 60 ? 'high' : 'medium',
      description: 'M.Tech in Biotechnology, then industry R&D or pharma',
    });
  }

  // Direct Job (Pharma/Biotech Industry)
  if (indices.financial_feasibility_band === 'not_feasible' || indices.financial_feasibility_analysis.income_urgency_level === 'very_high') {
    paths.push({
      path_id: 'direct_industry_job',
      path_name: 'Direct Industry Job (Pharma/Biotech)',
      fit_score: Math.round(indices.application_readiness_score * 0.6 + (100 - indices.research_vs_industry_clarity) * 0.4),
      feasibility_score: Math.round((100 - indices.financial_feasibility_score) * 0.6 + indices.application_readiness_score * 0.4),
      confidence: indices.application_readiness_score >= 50 ? 'high' : 'medium',
      description: 'Direct entry into pharma or biotech industry jobs',
    });
  }

  // Teaching Career
  if (signals.vision_teaching > 0.5 || signals.pivot_teaching_openness > 0.5) {
    paths.push({
      path_id: 'teaching_career',
      path_name: 'Teaching Career',
      fit_score: Math.round(signals.vision_teaching * 0.6 + indices.career_commitment_score * 0.4),
      feasibility_score: Math.round(indices.application_readiness_score * 0.5 + indices.competitive_readiness_score * 0.5),
      confidence: 'medium',
      description: 'M.Sc → Teaching position or research fellowship',
    });
  }

  // Sort by fit_score and feasibility_score combined
  paths.sort((a, b) => (b.fit_score + b.feasibility_score) - (a.fit_score + a.feasibility_score));

  return paths.slice(0, 4); // Return top 4 paths
}

