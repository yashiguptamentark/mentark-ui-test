/**
 * B.Sc Computer Science Year 3 AI Context Builder
 * Structures analytics data for AI model consumption
 */

import type {
  BScCsY3Analytics,
  BScCsY3Signals,
  BScCsY3Indices,
} from "../analytics/bsc-cs-y3-analytics";

export interface BScCsY3AIContext {
  // Student Profile
  year: number;
  degree: string;

  // Primary Analytics (AI-friendly format)
  placement_readiness: {
    score: number;
    band: string;
    coding_readiness: string;
    system_design_readiness: string;
    portfolio_status: string;
    interview_prep_level: string;
  };

  interview_performance: {
    score: number;
    band: string;
    coding_performance: string;
    behavioral_comfort: string;
    weaknesses: string[];
    resilience_level: string;
    rounds_cleared: string;
  };

  job_search_strategy: {
    score: number;
    band: string;
    targeting_tier: string;
    application_volume: string;
    networking_activity: string;
    resume_quality: string;
    search_focus: string;
  };

  offer_evaluation: {
    readiness: number;
    band: string;
    salary_expectations: string;
    negotiation_comfort: string;
    decision_process: string;
    location_importance: string;
    offers_received: string;
  };

  financial_decision: {
    clarity: number;
    band: string;
    pressure_level: string;
    loan_burden: string;
    family_expectations: string;
    salary_realism: string;
    independence_urgency: string;
  };

  career_commitment: {
    score: number;
    band: string;
    tech_commitment_level: string;
    mtech_consideration: string;
    pivot_consideration: string;
    satisfaction: string;
    long_term_vision: string;
  };

  specialization_finalization: {
    score: number;
    band: string;
    specialization_choice: string;
    confidence_level: string;
    skills_alignment: string;
    flexibility: string;
    job_alignment_importance: string;
  };

  decision_anxiety: {
    anxiety_level: string;
    band: string;
    peer_comparison_impact: string;
    time_pressure: string;
    support_system: string;
    goals_clarity: string;
    decision_paralysis_handling: string;
  };

  // Context Signals (for nuanced AI generation)
  signals: {
    financial_pressure_placement: number;
    placement_confidence: number;
    placement_anxiety: number;
    career_commitment_strong: boolean;
    specialization_finalized: boolean;
    interview_ready: boolean;
    pivot_consideration_active: boolean;
    mtech_consideration_active: boolean;
  };

  // Confidence Score
  confidence_score: number;
}

/**
 * Build AI Context from Analytics
 */
export function buildBScCsY3AIContext(
  analytics: BScCsY3Analytics,
  signals: BScCsY3Signals
): BScCsY3AIContext {
  const { indices, primary_analytics } = analytics;

  return {
    year: 3,
    degree: "B.Sc Computer Science",

    placement_readiness: {
      score: indices.placement_readiness_score,
      band: indices.placement_readiness_band,
      coding_readiness: primary_analytics.placement_readiness.coding_readiness,
      system_design_readiness: primary_analytics.placement_readiness.system_design_readiness,
      portfolio_status: primary_analytics.placement_readiness.portfolio_status,
      interview_prep_level: primary_analytics.placement_readiness.interview_prep_level,
    },

    interview_performance: {
      score: indices.interview_performance_score,
      band: indices.interview_performance_band,
      coding_performance: primary_analytics.interview_performance.coding_performance,
      behavioral_comfort: primary_analytics.interview_performance.behavioral_comfort,
      weaknesses: primary_analytics.interview_performance.weaknesses,
      resilience_level: primary_analytics.interview_performance.resilience_level,
      rounds_cleared: getRoundsClearedLevel(signals.interview_rounds_cleared),
    },

    job_search_strategy: {
      score: indices.job_search_strategy_score,
      band: indices.job_search_strategy_band,
      targeting_tier: primary_analytics.job_search_strategy.targeting_tier,
      application_volume: primary_analytics.job_search_strategy.application_volume,
      networking_activity: primary_analytics.job_search_strategy.networking_activity,
      resume_quality: primary_analytics.job_search_strategy.resume_quality,
      search_focus: getJobSearchFocus(signals.off_campus_vs_campus, signals.job_search_strategy),
    },

    offer_evaluation: {
      readiness: indices.offer_evaluation_readiness,
      band: indices.offer_evaluation_band,
      salary_expectations: primary_analytics.offer_evaluation.salary_expectations,
      negotiation_comfort: primary_analytics.offer_evaluation.negotiation_comfort,
      decision_process: primary_analytics.offer_evaluation.decision_process,
      location_importance: primary_analytics.offer_evaluation.location_importance,
      offers_received: getOffersReceivedLevel(signals.job_offers_received),
    },

    financial_decision: {
      clarity: indices.financial_decision_clarity,
      band: indices.financial_decision_band,
      pressure_level: primary_analytics.financial_decision.pressure_level,
      loan_burden: primary_analytics.financial_decision.loan_burden,
      family_expectations: primary_analytics.financial_decision.family_expectations,
      salary_realism: primary_analytics.financial_decision.salary_realism,
      independence_urgency: getIndependenceUrgency(signals.financial_independence_urgency),
    },

    career_commitment: {
      score: indices.career_commitment_score,
      band: indices.career_commitment_band,
      tech_commitment_level: primary_analytics.career_commitment.tech_commitment_level,
      mtech_consideration: primary_analytics.career_commitment.mtech_consideration,
      pivot_consideration: primary_analytics.career_commitment.pivot_consideration,
      satisfaction: primary_analytics.career_commitment.satisfaction,
      long_term_vision: getLongTermVisionLevel(signals.long_term_career_vision),
    },

    specialization_finalization: {
      score: indices.specialization_finalization_score,
      band: indices.specialization_finalization_band,
      specialization_choice: primary_analytics.specialization_finalization.specialization_choice,
      confidence_level: primary_analytics.specialization_finalization.confidence_level,
      skills_alignment: primary_analytics.specialization_finalization.skills_alignment,
      flexibility: primary_analytics.specialization_finalization.flexibility,
      job_alignment_importance: getJobAlignmentImportance(signals.specialization_job_alignment_importance),
    },

    decision_anxiety: {
      anxiety_level: primary_analytics.decision_anxiety.anxiety_level,
      band: indices.decision_anxiety_band,
      peer_comparison_impact: primary_analytics.decision_anxiety.peer_comparison_impact,
      time_pressure: primary_analytics.decision_anxiety.time_pressure,
      support_system: primary_analytics.decision_anxiety.support_system,
      goals_clarity: primary_analytics.decision_anxiety.goals_clarity,
      decision_paralysis_handling: getDecisionParalysisHandling(signals.decision_paralysis_handling),
    },

    signals: {
      financial_pressure_placement: signals.financial_pressure_placement,
      placement_confidence: signals.placement_confidence,
      placement_anxiety: signals.placement_anxiety,
      career_commitment_strong: signals.tech_career_commitment > 0.7,
      specialization_finalized: signals.specialization_clarity_final > 0.7 && signals.specialization_confidence > 0.7,
      interview_ready: signals.coding_interview_readiness > 0.7 && signals.system_design_readiness > 0.6,
      pivot_consideration_active: signals.pivot_consideration > 0.6,
      mtech_consideration_active: signals.mtech_consideration > 0.6,
    },

    confidence_score: analytics.confidence_score,
  };
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getRoundsClearedLevel(roundsCleared: number): string {
  if (roundsCleared > 0.8) return "5+ complete processes cleared";
  if (roundsCleared > 0.6) return "3-4 complete processes cleared";
  if (roundsCleared > 0.4) return "1-2 complete processes cleared";
  if (roundsCleared > 0.2) return "some rounds cleared";
  return "no rounds cleared yet";
}

function getJobSearchFocus(
  offCampusVsCampus: number,
  jobSearchStrategy: number
): string {
  if (offCampusVsCampus > 0.7) return "off-campus focused";
  if (offCampusVsCampus < 0.3) return "campus placement focused";
  if (jobSearchStrategy > 0.7) return "strategic multi-channel approach";
  return "balanced approach";
}

function getOffersReceivedLevel(offersReceived: number): string {
  if (offersReceived > 0.8) return "multiple offers";
  if (offersReceived > 0.6) return "one offer";
  if (offersReceived > 0.3) return "in process, no offers yet";
  return "haven't reached offer stage";
}

function getIndependenceUrgency(urgency: number): string {
  if (urgency > 0.7) return "very urgent - need to support family";
  if (urgency > 0.4) return "urgent - want to be independent soon";
  if (urgency > 0.2) return "moderate - can wait a bit";
  return "not urgent - family can support";
}

function getLongTermVisionLevel(vision: number): string {
  if (vision > 0.7) return "very clear long-term vision";
  if (vision > 0.4) return "somewhat clear vision";
  if (vision > 0.2) return "developing vision";
  return "unclear - still figuring out";
}

function getJobAlignmentImportance(importance: number): string {
  if (importance > 0.7) return "very important - only matching roles";
  if (importance > 0.4) return "important - prefer matching roles";
  if (importance > 0.2) return "not very important - open to any tech role";
  return "not important - any job is fine";
}

function getDecisionParalysisHandling(handling: number): string {
  if (handling > 0.7) return "make decisions quickly and confidently";
  if (handling > 0.4) return "take time but eventually decide";
  if (handling > 0.2) return "struggle with decisions - need help";
  return "avoid making decisions - procrastinate";
}






