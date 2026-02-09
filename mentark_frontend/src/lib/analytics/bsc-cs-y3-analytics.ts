/**
 * B.Sc Computer Science Year 3 Analytics Engine
 * Computes analytics for third-year computer science students
 * Focus: Placement Readiness, Interview Performance, Offer Evaluation, Career Decisions
 */

export interface BScCsY3Signals {
  // S1: Placement Readiness (8 signals)
  leetcode_activity_level: number;
  coding_problems_solved: number;
  system_design_readiness: number;
  coding_interview_readiness: number;
  interview_prep_activities: number;
  mock_interview_count: number;
  portfolio_strength: number;
  interview_concerns: number;

  // S2: Job Search Strategy (7 signals)
  company_targeting_tier: number;
  application_volume: number;
  networking_activity: number;
  resume_quality: number;
  job_search_strategy: number;
  placement_confidence: number;
  off_campus_vs_campus: number;

  // S3: Interview Performance (6 signals)
  coding_round_performance: number;
  behavioral_interview_comfort: number;
  interview_weaknesses: number;
  interview_rounds_cleared: number;
  rejection_resilience: number;
  overall_interview_performance: number;

  // S4: Offer Evaluation (6 signals)
  salary_expectation_minimum: number;
  offer_factors_priority: number;
  salary_negotiation_comfort: number;
  job_offers_received: number;
  offer_decision_process: number;
  location_importance: number;

  // S5: Financial Decisions (6 signals)
  financial_pressure_placement: number;
  education_loan_burden: number;
  family_job_expectations: number;
  financial_independence_urgency: number;
  salary_expectation_realism: number;
  salary_vs_brand_tradeoff: number;

  // S6: Career Commitment (6 signals)
  tech_career_commitment: number;
  mtech_consideration: number;
  specialization_clarity_final: number;
  pivot_consideration: number;
  bsc_cs_satisfaction: number;
  long_term_career_vision: number;

  // S7: Specialization Finalization (6 signals)
  specialization_choice_final: number;
  specialization_confidence: number;
  specialization_choice_factors: number;
  skills_specialization_alignment: number;
  specialization_flexibility: number;
  specialization_job_alignment_importance: number;

  // S8: Decision Anxiety (7 signals)
  placement_anxiety: number;
  peer_comparison_impact: number;
  placement_time_pressure: number;
  placement_worries: number;
  support_system_strength: number;
  placement_goals_clarity: number;
  decision_paralysis_handling: number;
}

export interface BScCsY3Indices {
  // Placement Readiness Index
  placement_readiness_score: number; // 0-100
  placement_readiness_band: string; // "ready" | "almost-ready" | "getting-ready" | "needs-work"

  // Interview Performance Index
  interview_performance_score: number; // 0-100
  interview_performance_band: string; // "excellent" | "good" | "average" | "needs-improvement"

  // Job Search Strategy Index
  job_search_strategy_score: number; // 0-100
  job_search_strategy_band: string; // "strategic" | "moderate" | "basic" | "unfocused"

  // Offer Evaluation Readiness
  offer_evaluation_readiness: number; // 0-100
  offer_evaluation_band: string; // "ready" | "prepared" | "developing" | "unprepared"

  // Financial Decision Clarity
  financial_decision_clarity: number; // 0-100
  financial_decision_band: string; // "clear" | "moderate" | "uncertain"

  // Career Commitment Score
  career_commitment_score: number; // 0-100
  career_commitment_band: string; // "very-committed" | "committed" | "uncertain" | "exploring"

  // Specialization Finalization Score
  specialization_finalization_score: number; // 0-100
  specialization_finalization_band: string; // "finalized" | "almost-finalized" | "developing" | "uncertain"

  // Decision Anxiety Index (inverted - lower anxiety = higher score)
  decision_anxiety_index: number; // 0-100 (inverted)
  decision_anxiety_band: string; // "low" | "moderate" | "high"

  // Overall Placement Readiness Score
  overall_placement_readiness: number; // 0-100
  overall_placement_readiness_band: string; // "ready" | "almost-ready" | "getting-ready" | "needs-work"

  // Confidence Score
  confidence_score: number; // 0-100
}

export interface BScCsY3PrimaryAnalytics {
  placement_readiness: {
    score: number;
    band: string;
    coding_readiness: string;
    system_design_readiness: string;
    portfolio_status: string;
    interview_prep_level: string;
    description: string;
  };

  interview_performance: {
    score: number;
    band: string;
    coding_performance: string;
    behavioral_comfort: string;
    weaknesses: string[];
    resilience_level: string;
    description: string;
  };

  job_search_strategy: {
    score: number;
    band: string;
    targeting_tier: string;
    application_volume: string;
    networking_activity: string;
    resume_quality: string;
    description: string;
  };

  offer_evaluation: {
    readiness: number;
    band: string;
    salary_expectations: string;
    negotiation_comfort: string;
    decision_process: string;
    location_importance: string;
    description: string;
  };

  financial_decision: {
    clarity: number;
    band: string;
    pressure_level: string;
    loan_burden: string;
    family_expectations: string;
    salary_realism: string;
    description: string;
  };

  career_commitment: {
    score: number;
    band: string;
    tech_commitment_level: string;
    mtech_consideration: string;
    pivot_consideration: string;
    satisfaction: string;
    description: string;
  };

  specialization_finalization: {
    score: number;
    band: string;
    specialization_choice: string;
    confidence_level: string;
    skills_alignment: string;
    flexibility: string;
    description: string;
  };

  decision_anxiety: {
    anxiety_level: string;
    band: string;
    peer_comparison_impact: string;
    time_pressure: string;
    support_system: string;
    goals_clarity: string;
    description: string;
  };
}

export interface BScCsY3EnhancedAnalytics {
  placement_timeline: {
    coding_prep_status: string;
    system_design_status: string;
    interview_practice_status: string;
    portfolio_building_status: string;
    timeline_recommendation: string;
  };

  interview_improvement_plan: {
    coding_improvements: string[];
    behavioral_improvements: string[];
    system_design_improvements: string[];
    mock_interview_recommendation: string;
  };

  job_search_action_plan: {
    target_companies: string[];
    application_strategy: string[];
    networking_actions: string[];
    resume_improvements: string[];
  };

  offer_evaluation_framework: {
    salary_considerations: string[];
    company_factors: string[];
    role_factors: string[];
    decision_timeline: string;
  };

  financial_planning: {
    salary_expectations_guidance: string;
    loan_repayment_planning: string;
    family_communication_guide: string;
    negotiation_strategy: string;
  };

  career_path_recommendations: {
    if_tech_committed: string[];
    if_mtech_considering: string[];
    if_pivot_considering: string[];
    if_uncertain: string[];
  };

  specialization_action_plan: {
    if_systems: string[];
    if_ai_ml: string[];
    if_web: string[];
    if_data_science: string[];
    if_security: string[];
    if_uncertain: string[];
  };

  anxiety_management: {
    peer_comparison_strategy: string;
    time_management: string;
    support_system_building: string;
    goal_setting_guidance: string;
    decision_making_framework: string;
  };
}

export interface BScCsY3Analytics {
  indices: BScCsY3Indices;
  primary_analytics: BScCsY3PrimaryAnalytics;
  enhanced_analytics: BScCsY3EnhancedAnalytics;
  signals: BScCsY3Signals;
  confidence_score: number;
}

/**
 * Main analytics computation function
 */
export function computeBScCsY3Analytics(
  signals: BScCsY3Signals
): BScCsY3Analytics {
  // Compute indices
  const indices = computeIndices(signals);

  // Compute primary analytics
  const primary_analytics = computePrimaryAnalytics(signals, indices);

  // Compute enhanced analytics
  const enhanced_analytics = computeEnhancedAnalytics(signals, indices);

  // Overall confidence score
  const confidence_score = indices.confidence_score;

  return {
    indices,
    primary_analytics,
    enhanced_analytics,
    signals,
    confidence_score,
  };
}

/**
 * Compute all indices
 */
function computeIndices(signals: BScCsY3Signals): BScCsY3Indices {
  // 1. Placement Readiness Score
  const placement_readiness_score = Math.round(
    (signals.coding_interview_readiness * 0.3 +
      signals.system_design_readiness * 0.2 +
      signals.portfolio_strength * 0.15 +
      signals.interview_prep_activities * 0.15 +
      signals.coding_problems_solved * 0.1 +
      signals.mock_interview_count * 0.1) *
      100
  );

  const placement_readiness_band = scoreToBand(
    placement_readiness_score,
    [75, 50, 25],
    ["ready", "almost-ready", "getting-ready", "needs-work"]
  );

  // 2. Interview Performance Score
  const interview_performance_score = Math.round(
    (signals.overall_interview_performance * 0.3 +
      signals.coding_round_performance * 0.25 +
      signals.behavioral_interview_comfort * 0.2 +
      signals.interview_rounds_cleared * 0.15 +
      signals.rejection_resilience * 0.1) *
      100
  );

  const interview_performance_band = scoreToBand(
    interview_performance_score,
    [75, 50, 25],
    ["excellent", "good", "average", "needs-improvement"]
  );

  // 3. Job Search Strategy Score
  const job_search_strategy_score = Math.round(
    (signals.job_search_strategy * 0.25 +
      signals.company_targeting_tier * 0.2 +
      signals.application_volume * 0.2 +
      signals.networking_activity * 0.2 +
      signals.resume_quality * 0.15) *
      100
  );

  const job_search_strategy_band = scoreToBand(
    job_search_strategy_score,
    [70, 45, 25],
    ["strategic", "moderate", "basic", "unfocused"]
  );

  // 4. Offer Evaluation Readiness
  const offer_evaluation_readiness = Math.round(
    (signals.offer_factors_priority * 0.3 +
      signals.salary_negotiation_comfort * 0.25 +
      signals.offer_decision_process * 0.25 +
      signals.location_importance * 0.2) *
      100
  );

  const offer_evaluation_band = scoreToBand(
    offer_evaluation_readiness,
    [70, 45, 25],
    ["ready", "prepared", "developing", "unprepared"]
  );

  // 5. Financial Decision Clarity
  const financial_decision_clarity = Math.round(
    (signals.salary_expectation_realism * 0.3 +
      (1 - signals.financial_pressure_placement) * 0.25 +
      (1 - signals.education_loan_burden) * 0.2 +
      (1 - signals.family_job_expectations) * 0.15 +
      signals.salary_vs_brand_tradeoff * 0.1) *
      100
  );

  const financial_decision_band = scoreToBand(
    financial_decision_clarity,
    [70, 40],
    ["clear", "moderate", "uncertain"]
  );

  // 6. Career Commitment Score
  const career_commitment_score = Math.round(
    (signals.tech_career_commitment * 0.3 +
      signals.bsc_cs_satisfaction * 0.25 +
      (1 - signals.pivot_consideration) * 0.2 +
      signals.long_term_career_vision * 0.15 +
      signals.specialization_clarity_final * 0.1) *
      100
  );

  const career_commitment_band = scoreToBand(
    career_commitment_score,
    [75, 50, 25],
    ["very-committed", "committed", "uncertain", "exploring"]
  );

  // 7. Specialization Finalization Score
  const specialization_finalization_score = Math.round(
    (signals.specialization_clarity_final * 0.3 +
      signals.specialization_confidence * 0.25 +
      signals.skills_specialization_alignment * 0.25 +
      signals.specialization_choice_factors * 0.2) *
      100
  );

  const specialization_finalization_band = scoreToBand(
    specialization_finalization_score,
    [75, 50, 25],
    ["finalized", "almost-finalized", "developing", "uncertain"]
  );

  // 8. Decision Anxiety Index (inverted - lower anxiety = higher score)
  const decision_anxiety_index = Math.round(
    ((1 - signals.placement_anxiety) * 0.3 +
      (1 - signals.peer_comparison_impact) * 0.2 +
      (1 - signals.placement_time_pressure) * 0.2 +
      signals.support_system_strength * 0.15 +
      signals.placement_goals_clarity * 0.1 +
      signals.decision_paralysis_handling * 0.05) *
      100
  );

  const decision_anxiety_band = scoreToBand(
    decision_anxiety_index,
    [70, 40],
    ["low", "moderate", "high"]
  );

  // 9. Overall Placement Readiness Score
  const overall_placement_readiness = Math.round(
    (placement_readiness_score * 0.3 +
      interview_performance_score * 0.25 +
      job_search_strategy_score * 0.2 +
      offer_evaluation_readiness * 0.15 +
      career_commitment_score * 0.1) *
      100 / 100
  );

  const overall_placement_readiness_band = scoreToBand(
    overall_placement_readiness,
    [75, 50, 25],
    ["ready", "almost-ready", "getting-ready", "needs-work"]
  );

  // 10. Confidence Score
  const confidence_score = Math.round(
    (placement_readiness_score * 0.2 +
      interview_performance_score * 0.2 +
      job_search_strategy_score * 0.15 +
      career_commitment_score * 0.15 +
      specialization_finalization_score * 0.1 +
      offer_evaluation_readiness * 0.1 +
      (1 - signals.placement_anxiety) * 0.1) *
      100 / 100
  );

  return {
    placement_readiness_score,
    placement_readiness_band,
    interview_performance_score,
    interview_performance_band,
    job_search_strategy_score,
    job_search_strategy_band,
    offer_evaluation_readiness,
    offer_evaluation_band,
    financial_decision_clarity,
    financial_decision_band,
    career_commitment_score,
    career_commitment_band,
    specialization_finalization_score,
    specialization_finalization_band,
    decision_anxiety_index,
    decision_anxiety_band,
    overall_placement_readiness,
    overall_placement_readiness_band,
    confidence_score,
  };
}

/**
 * Helper: Convert score to band
 */
function scoreToBand(
  score: number,
  thresholds: number[],
  bands: string[]
): string {
  for (let i = 0; i < thresholds.length; i++) {
    if (score >= thresholds[i]) {
      return bands[i];
    }
  }
  return bands[bands.length - 1];
}

/**
 * Compute primary analytics cards
 */
function computePrimaryAnalytics(
  signals: BScCsY3Signals,
  indices: BScCsY3Indices
): BScCsY3PrimaryAnalytics {
  return {
    placement_readiness: {
      score: indices.placement_readiness_score,
      band: indices.placement_readiness_band,
      coding_readiness: signals.coding_interview_readiness > 0.7 ? "ready" : signals.coding_interview_readiness > 0.4 ? "getting ready" : "needs preparation",
      system_design_readiness: signals.system_design_readiness > 0.7 ? "comfortable" : signals.system_design_readiness > 0.4 ? "learning" : "needs work",
      portfolio_status: signals.portfolio_strength > 0.7 ? "strong" : signals.portfolio_strength > 0.4 ? "moderate" : "needs building",
      interview_prep_level: signals.interview_prep_activities > 0.7 ? "active" : signals.interview_prep_activities > 0.4 ? "moderate" : "minimal",
      description: generatePlacementReadinessDescription(indices, signals),
    },

    interview_performance: {
      score: indices.interview_performance_score,
      band: indices.interview_performance_band,
      coding_performance: signals.coding_round_performance > 0.7 ? "strong" : signals.coding_round_performance > 0.4 ? "moderate" : "needs improvement",
      behavioral_comfort: signals.behavioral_interview_comfort > 0.7 ? "comfortable" : signals.behavioral_interview_comfort > 0.4 ? "moderate" : "uncomfortable",
      weaknesses: identifyInterviewWeaknesses(signals),
      resilience_level: signals.rejection_resilience > 0.7 ? "resilient" : signals.rejection_resilience > 0.4 ? "moderate" : "needs work",
      description: generateInterviewPerformanceDescription(indices, signals),
    },

    job_search_strategy: {
      score: indices.job_search_strategy_score,
      band: indices.job_search_strategy_band,
      targeting_tier: signals.company_targeting_tier > 0.8 ? "top-tier (FAANG)" : signals.company_targeting_tier > 0.5 ? "mid-tier" : "open to all",
      application_volume: signals.application_volume > 0.7 ? "high volume" : signals.application_volume > 0.4 ? "moderate" : "low volume",
      networking_activity: signals.networking_activity > 0.7 ? "very active" : signals.networking_activity > 0.4 ? "moderate" : "minimal",
      resume_quality: signals.resume_quality > 0.7 ? "excellent" : signals.resume_quality > 0.4 ? "good" : "needs improvement",
      description: generateJobSearchStrategyDescription(indices, signals),
    },

    offer_evaluation: {
      readiness: indices.offer_evaluation_readiness,
      band: indices.offer_evaluation_band,
      salary_expectations: signals.salary_expectation_minimum > 0.8 ? "high expectations" : signals.salary_expectation_minimum > 0.5 ? "moderate" : "flexible",
      negotiation_comfort: signals.salary_negotiation_comfort > 0.7 ? "comfortable" : signals.salary_negotiation_comfort > 0.4 ? "moderate" : "uncomfortable",
      decision_process: signals.offer_decision_process > 0.7 ? "structured" : signals.offer_decision_process > 0.4 ? "developing" : "unclear",
      location_importance: signals.location_importance > 0.7 ? "very important" : signals.location_importance > 0.4 ? "somewhat important" : "flexible",
      description: generateOfferEvaluationDescription(indices, signals),
    },

    financial_decision: {
      clarity: indices.financial_decision_clarity,
      band: indices.financial_decision_band,
      pressure_level: signals.financial_pressure_placement > 0.7 ? "high" : signals.financial_pressure_placement > 0.4 ? "moderate" : "low",
      loan_burden: signals.education_loan_burden > 0.7 ? "significant" : signals.education_loan_burden > 0.4 ? "moderate" : "minimal",
      family_expectations: signals.family_job_expectations > 0.7 ? "high expectations" : signals.family_job_expectations > 0.4 ? "moderate" : "supportive",
      salary_realism: signals.salary_expectation_realism > 0.7 ? "realistic" : signals.salary_expectation_realism > 0.4 ? "moderate" : "needs adjustment",
      description: generateFinancialDecisionDescription(indices, signals),
    },

    career_commitment: {
      score: indices.career_commitment_score,
      band: indices.career_commitment_band,
      tech_commitment_level: signals.tech_career_commitment > 0.7 ? "very committed" : signals.tech_career_commitment > 0.4 ? "committed" : "uncertain",
      mtech_consideration: signals.mtech_consideration > 0.7 ? "actively considering" : signals.mtech_consideration > 0.4 ? "somewhat considering" : "focused on job",
      pivot_consideration: signals.pivot_consideration > 0.7 ? "actively considering" : signals.pivot_consideration > 0.4 ? "somewhat considering" : "committed to tech",
      satisfaction: signals.bsc_cs_satisfaction > 0.7 ? "very satisfied" : signals.bsc_cs_satisfaction > 0.4 ? "satisfied" : "uncertain",
      description: generateCareerCommitmentDescription(indices, signals),
    },

    specialization_finalization: {
      score: indices.specialization_finalization_score,
      band: indices.specialization_finalization_band,
      specialization_choice: signals.specialization_clarity_final > 0.7 ? "clear choice" : signals.specialization_clarity_final > 0.4 ? "narrowing down" : "exploring",
      confidence_level: signals.specialization_confidence > 0.7 ? "very confident" : signals.specialization_confidence > 0.4 ? "confident" : "uncertain",
      skills_alignment: signals.skills_specialization_alignment > 0.7 ? "well aligned" : signals.skills_specialization_alignment > 0.4 ? "moderate" : "needs work",
      flexibility: signals.specialization_flexibility > 0.7 ? "very flexible" : signals.specialization_flexibility > 0.4 ? "moderate" : "committed to choice",
      description: generateSpecializationFinalizationDescription(indices, signals),
    },

    decision_anxiety: {
      anxiety_level: signals.placement_anxiety > 0.7 ? "high" : signals.placement_anxiety > 0.4 ? "moderate" : "low",
      band: indices.decision_anxiety_band,
      peer_comparison_impact: signals.peer_comparison_impact > 0.7 ? "high impact" : signals.peer_comparison_impact > 0.4 ? "moderate" : "low impact",
      time_pressure: signals.placement_time_pressure > 0.7 ? "high pressure" : signals.placement_time_pressure > 0.4 ? "moderate" : "manageable",
      support_system: signals.support_system_strength > 0.7 ? "strong support" : signals.support_system_strength > 0.4 ? "moderate" : "limited support",
      goals_clarity: signals.placement_goals_clarity > 0.7 ? "clear goals" : signals.placement_goals_clarity > 0.4 ? "moderate" : "unclear",
      description: generateDecisionAnxietyDescription(indices, signals),
    },
  };
}

/**
 * Compute enhanced analytics
 */
function computeEnhancedAnalytics(
  signals: BScCsY3Signals,
  indices: BScCsY3Indices
): BScCsY3EnhancedAnalytics {
  return {
    placement_timeline: {
      coding_prep_status: signals.coding_interview_readiness > 0.7 ? "on track" : "needs more work",
      system_design_status: signals.system_design_readiness > 0.7 ? "on track" : "needs more work",
      interview_practice_status: signals.mock_interview_count > 0.7 ? "good practice" : "need more practice",
      portfolio_building_status: signals.portfolio_strength > 0.7 ? "strong portfolio" : "needs building",
      timeline_recommendation: generateTimelineRecommendation(signals, indices),
    },

    interview_improvement_plan: {
      coding_improvements: identifyCodingImprovements(signals),
      behavioral_improvements: identifyBehavioralImprovements(signals),
      system_design_improvements: identifySystemDesignImprovements(signals),
      mock_interview_recommendation: signals.mock_interview_count > 0.7 ? "Continue regular practice" : "Increase mock interview frequency",
    },

    job_search_action_plan: {
      target_companies: identifyTargetCompanies(signals),
      application_strategy: identifyApplicationStrategy(signals),
      networking_actions: identifyNetworkingActions(signals),
      resume_improvements: identifyResumeImprovements(signals),
    },

    offer_evaluation_framework: {
      salary_considerations: identifySalaryConsiderations(signals),
      company_factors: identifyCompanyFactors(signals),
      role_factors: identifyRoleFactors(signals),
      decision_timeline: "Evaluate offers within 1-2 weeks, negotiate if needed",
    },

    financial_planning: {
      salary_expectations_guidance: generateSalaryExpectationsGuidance(signals),
      loan_repayment_planning: generateLoanRepaymentPlanning(signals),
      family_communication_guide: generateFamilyCommunicationGuide(signals),
      negotiation_strategy: generateNegotiationStrategy(signals),
    },

    career_path_recommendations: {
      if_tech_committed: generateTechCommittedRecommendations(signals),
      if_mtech_considering: generateMtechConsideringRecommendations(signals),
      if_pivot_considering: generatePivotConsideringRecommendations(signals),
      if_uncertain: generateUncertainRecommendations(signals),
    },

    specialization_action_plan: {
      if_systems: ["Focus on systems design", "Build infrastructure projects", "Target backend/system engineer roles"],
      if_ai_ml: ["Build ML projects", "Study advanced ML concepts", "Target ML engineer/data scientist roles"],
      if_web: ["Build full-stack projects", "Master modern frameworks", "Target frontend/backend/full-stack roles"],
      if_data_science: ["Build data analysis projects", "Learn data tools", "Target data analyst/scientist roles"],
      if_security: ["Build security projects", "Participate in CTF competitions", "Target security engineer roles"],
      if_uncertain: ["Explore different specializations", "Build diverse projects", "Keep options open"],
    },

    anxiety_management: {
      peer_comparison_strategy: generatePeerComparisonStrategy(signals),
      time_management: generateTimeManagementStrategy(signals),
      support_system_building: generateSupportSystemStrategy(signals),
      goal_setting_guidance: generateGoalSettingGuidance(signals),
      decision_making_framework: generateDecisionMakingFramework(signals),
    },
  };
}

// =====================================================
// HELPER FUNCTIONS FOR DESCRIPTION GENERATION
// =====================================================

function generatePlacementReadinessDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.placement_readiness_band;
  if (band === "ready") return "You are well-prepared for placement interviews with strong coding skills and portfolio.";
  if (band === "almost-ready") return "You are almost ready - focus on strengthening weak areas and practice more.";
  if (band === "getting-ready") return "You are making progress but need more preparation and practice.";
  return "You need significant preparation before placement interviews - start intensive practice now.";
}

function generateInterviewPerformanceDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.interview_performance_band;
  if (band === "excellent") return "Your interview performance is excellent - you're clearing rounds successfully.";
  if (band === "good") return "Your interview performance is good - continue improving and practicing.";
  if (band === "average") return "Your interview performance is average - identify weaknesses and improve systematically.";
  return "Your interview performance needs significant improvement - focus on core skills and practice regularly.";
}

function generateJobSearchStrategyDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.job_search_strategy_band;
  if (band === "strategic") return "You have a strategic job search approach with clear targeting and networking.";
  if (band === "moderate") return "Your job search strategy is moderate - consider increasing applications and networking.";
  if (band === "basic") return "Your job search strategy is basic - develop a more structured approach.";
  return "Your job search needs more focus - create a clear strategy and increase activity.";
}

function generateOfferEvaluationDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.offer_evaluation_band;
  if (band === "ready") return "You are ready to evaluate offers with clear criteria and negotiation comfort.";
  if (band === "prepared") return "You are prepared to evaluate offers but may need more clarity on priorities.";
  if (band === "developing") return "Your offer evaluation readiness is developing - clarify your priorities.";
  return "You need to develop a clear framework for evaluating offers - consider your priorities carefully.";
}

function generateFinancialDecisionDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.financial_decision_band;
  if (band === "clear") return "You have clear financial decision-making with realistic expectations.";
  if (band === "moderate") return "Your financial decision clarity is moderate - consider refining your expectations.";
  return "Your financial decisions need more clarity - research market rates and set realistic expectations.";
}

function generateCareerCommitmentDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.career_commitment_band;
  if (band === "very-committed") return "You are very committed to your tech career path with clear goals.";
  if (band === "committed") return "You are committed to tech but may be exploring some alternatives.";
  if (band === "uncertain") return "You are uncertain about your career commitment - take time to reflect.";
  return "You are exploring different career paths - consider your interests and goals carefully.";
}

function generateSpecializationFinalizationDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.specialization_finalization_band;
  if (band === "finalized") return "You have finalized your specialization choice with confidence.";
  if (band === "almost-finalized") return "You are almost finalized on your specialization - make a decision soon.";
  if (band === "developing") return "Your specialization is still developing - continue exploring options.";
  return "Your specialization choice is uncertain - explore different areas to find your fit.";
}

function generateDecisionAnxietyDescription(
  indices: BScCsY3Indices,
  signals: BScCsY3Signals
): string {
  const band = indices.decision_anxiety_band;
  if (band === "low") return "You have low decision anxiety with good support and clear goals.";
  if (band === "moderate") return "You have moderate decision anxiety - focus on building support and clarity.";
  return "You have high decision anxiety - prioritize building support system and setting clear goals.";
}

// =====================================================
// HELPER FUNCTIONS FOR IDENTIFYING ITEMS
// =====================================================

function identifyInterviewWeaknesses(signals: BScCsY3Signals): string[] {
  const weaknesses: string[] = [];
  if (signals.interview_weaknesses > 0.7) {
    weaknesses.push("Time management");
    weaknesses.push("Problem-solving speed");
  }
  if (signals.behavioral_interview_comfort < 0.5) {
    weaknesses.push("Behavioral interview responses");
  }
  if (signals.coding_round_performance < 0.5) {
    weaknesses.push("Coding round performance");
  }
  return weaknesses.length > 0 ? weaknesses : ["Continue improving interview skills"];
}

function identifyCodingImprovements(signals: BScCsY3Signals): string[] {
  const improvements: string[] = [];
  if (signals.coding_interview_readiness < 0.7) improvements.push("Increase LeetCode practice");
  if (signals.coding_problems_solved < 0.7) improvements.push("Solve more coding problems");
  if (signals.mock_interview_count < 0.7) improvements.push("Practice more mock interviews");
  return improvements.length > 0 ? improvements : ["Maintain current practice level"];
}

function identifyBehavioralImprovements(signals: BScCsY3Signals): string[] {
  const improvements: string[] = [];
  if (signals.behavioral_interview_comfort < 0.7) improvements.push("Practice STAR method");
  if (signals.behavioral_interview_comfort < 0.7) improvements.push("Prepare common behavioral questions");
  return improvements.length > 0 ? improvements : ["Continue practicing behavioral interviews"];
}

function identifySystemDesignImprovements(signals: BScCsY3Signals): string[] {
  const improvements: string[] = [];
  if (signals.system_design_readiness < 0.7) improvements.push("Study system design concepts");
  if (signals.system_design_readiness < 0.7) improvements.push("Practice system design problems");
  return improvements.length > 0 ? improvements : ["Continue building system design knowledge"];
}

function identifyTargetCompanies(signals: BScCsY3Signals): string[] {
  if (signals.company_targeting_tier > 0.8) return ["FAANG companies", "Top product companies"];
  if (signals.company_targeting_tier > 0.5) return ["Mid-tier product companies", "Growth startups"];
  return ["Diversify targeting", "Apply to multiple company tiers"];
}

function identifyApplicationStrategy(signals: BScCsY3Signals): string[] {
  const strategies: string[] = [];
  if (signals.application_volume < 0.7) strategies.push("Increase application volume");
  if (signals.off_campus_vs_campus < 0.5) strategies.push("Focus on campus placements");
  else strategies.push("Combine campus and off-campus applications");
  return strategies;
}

function identifyNetworkingActions(signals: BScCsY3Signals): string[] {
  const actions: string[] = [];
  if (signals.networking_activity < 0.7) actions.push("Increase LinkedIn networking");
  if (signals.networking_activity < 0.7) actions.push("Connect with alumni");
  if (signals.networking_activity < 0.7) actions.push("Seek referrals");
  return actions.length > 0 ? actions : ["Continue networking activities"];
}

function identifyResumeImprovements(signals: BScCsY3Signals): string[] {
  const improvements: string[] = [];
  if (signals.resume_quality < 0.7) improvements.push("Get resume reviewed by seniors");
  if (signals.resume_quality < 0.7) improvements.push("Highlight projects and achievements");
  if (signals.resume_quality < 0.7) improvements.push("Optimize for ATS");
  return improvements.length > 0 ? improvements : ["Resume looks good"];
}

function identifySalaryConsiderations(signals: BScCsY3Signals): string[] {
  return [
    "Market rate research",
    "Cost of living in target cities",
    "Career growth potential",
    "Benefits and perks",
  ];
}

function identifyCompanyFactors(signals: BScCsY3Signals): string[] {
  return [
    "Company brand and reputation",
    "Growth trajectory",
    "Learning opportunities",
    "Work culture",
  ];
}

function identifyRoleFactors(signals: BScCsY3Signals): string[] {
  return [
    "Role alignment with specialization",
    "Technical challenges",
    "Career progression path",
    "Team and mentorship",
  ];
}

function generateTimelineRecommendation(
  signals: BScCsY3Signals,
  indices: BScCsY3Indices
): string {
  if (indices.placement_readiness_band === "ready") {
    return "You're ready - focus on interview practice and offer evaluation.";
  }
  if (indices.placement_readiness_band === "almost-ready") {
    return "1-2 months intensive preparation should make you ready.";
  }
  return "3-4 months of focused preparation needed before placement season.";
}

function generateSalaryExpectationsGuidance(signals: BScCsY3Signals): string {
  if (signals.salary_expectation_realism > 0.7) {
    return "Your salary expectations are realistic - continue with current expectations.";
  }
  return "Research market rates for your specialization and experience level to set realistic expectations.";
}

function generateLoanRepaymentPlanning(signals: BScCsY3Signals): string {
  if (signals.education_loan_burden > 0.7) {
    return "Plan salary expectations to cover loan EMIs - prioritize job opportunities with good salary.";
  }
  return "Loan burden is manageable - you have flexibility in job choices.";
}

function generateFamilyCommunicationGuide(signals: BScCsY3Signals): string {
  if (signals.family_job_expectations > 0.7) {
    return "Communicate your career goals clearly with family - set realistic expectations.";
  }
  return "Family is supportive - communicate your plans and involve them in decision-making.";
}

function generateNegotiationStrategy(signals: BScCsY3Signals): string {
  if (signals.salary_negotiation_comfort > 0.7) {
    return "You're comfortable with negotiation - prepare your negotiation points in advance.";
  }
  return "Practice negotiation scenarios - prepare to discuss salary and benefits confidently.";
}

function generateTechCommittedRecommendations(signals: BScCsY3Signals): string[] {
  return [
    "Focus on placement preparation",
    "Build strong portfolio",
    "Network with industry professionals",
    "Target companies aligned with your specialization",
  ];
}

function generateMtechConsideringRecommendations(signals: BScCsY3Signals): string[] {
  return [
    "Keep placement option open as backup",
    "If strong placement offer, consider job first",
    "If no good offers, pursue M.Tech",
    "Apply to both placements and M.Tech programs",
  ];
}

function generatePivotConsideringRecommendations(signals: BScCsY3Signals): string[] {
  return [
    "Explore alternative career paths",
    "Consider roles at intersection of tech and other fields",
    "Network with people in target fields",
    "Build skills for target field",
  ];
}

function generateUncertainRecommendations(signals: BScCsY3Signals): string[] {
  return [
    "Continue exploring options",
    "Take placement interviews - experience helps",
    "Keep M.Tech option open",
    "Talk to seniors and mentors",
  ];
}

function generatePeerComparisonStrategy(signals: BScCsY3Signals): string {
  if (signals.peer_comparison_impact > 0.7) {
    return "Focus on your own journey - avoid constant comparison, set personal goals.";
  }
  return "Use peer comparison as motivation, but focus on your own progress.";
}

function generateTimeManagementStrategy(signals: BScCsY3Signals): string {
  if (signals.placement_time_pressure > 0.7) {
    return "Prioritize interview preparation - create a focused schedule, avoid distractions.";
  }
  return "Maintain balanced preparation schedule - time pressure is manageable.";
}

function generateSupportSystemStrategy(signals: BScCsY3Signals): string {
  if (signals.support_system_strength < 0.5) {
    return "Build support network - connect with seniors, mentors, friends, and family.";
  }
  return "Leverage your support system - reach out when needed, share concerns and progress.";
}

function generateGoalSettingGuidance(signals: BScCsY3Signals): string {
  if (signals.placement_goals_clarity < 0.5) {
    return "Set clear placement goals - target companies, salary range, role preferences.";
  }
  return "Your goals are clear - review and refine them based on progress.";
}

function generateDecisionMakingFramework(signals: BScCsY3Signals): string {
  if (signals.decision_paralysis_handling < 0.5) {
    return "Use structured decision framework - list pros/cons, seek advice, set deadlines.";
  }
  return "You handle decisions well - continue using your decision-making approach.";
}






