/**
 * Transform B.Sc Computer Science Analytics to Path Generator Format
 * 
 * Converts analytics from the analytics API to the format expected by
 * career path generators
 */

import type { BScCsY1Analytics } from '@/lib/analytics/bsc-cs-y1-analytics';
import type { BScCsY2Analytics } from '@/lib/analytics/bsc-cs-y2-analytics';
import type { BScCsY3Analytics } from '@/lib/analytics/bsc-cs-y3-analytics';
import type { BScMathAnalytics, PathTemplate, GeneratedPath, GeneratedSlide } from './bscMathPathGenerator';

/**
 * Transform Year 1 CS analytics to path generator format
 * 
 * Maps CS Y1-specific analytics to the generic path generator interface
 */
export function transformCsY1Analytics(
  analytics: BScCsY1Analytics,
  userId: string,
  age: number = 19 // Default age for Year 1 students
): BScMathAnalytics {
  // Extract scores from CS Y1 analytics structure
  const scores = {
    abstraction_readiness: analytics.indices.computational_foundation_score, // Use computational foundation as proxy
    proof_comfort: analytics.indices.debugging_resilience_score, // Use debugging resilience as proxy
    learning_stability: analytics.indices.learning_adaptation_score, // Direct mapping
    conceptual_understanding: analytics.indices.computational_foundation_score, // Use computational foundation as proxy
    computational_skills: analytics.indices.computational_foundation_score, // Direct mapping
  };

  // Determine competitive position based on career clarity
  const careerClarity = analytics.indices.career_clarity;
  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (careerClarity >= 80) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (careerClarity >= 70) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (careerClarity >= 50) {
    competitive_position = 'Top 50%';
    competitive_percentile = 50;
  } else {
    competitive_position = 'Below 50%';
    competitive_percentile = 60;
  }

  // Financial pressure from indices
  const financialPressureRaw = analytics.indices.financial_pressure_index;
  const financial_pressure = financialPressureRaw / 100; // Normalize to 0-1
  let financial_pressure_level: 'LOW' | 'MODERATE' | 'HIGH' = 'LOW';
  
  if (analytics.indices.financial_pressure_band === 'high') {
    financial_pressure_level = 'HIGH';
  } else if (analytics.indices.financial_pressure_band === 'moderate') {
    financial_pressure_level = 'MODERATE';
  } else {
    financial_pressure_level = 'LOW';
  }

  // Top weaknesses and strengths based on Y1 indices
  const top_weaknesses: string[] = [];
  const top_strengths: string[] = [];

  // Identify weaknesses (scores < 50)
  if (scores.computational_skills < 50) top_weaknesses.push('Computational Foundation');
  if (scores.proof_comfort < 50) top_weaknesses.push('Debugging Resilience');
  if (scores.learning_stability < 50) top_weaknesses.push('Learning Adaptation');
  if (careerClarity < 50) top_weaknesses.push('Career Clarity');

  // Identify strengths (scores > 70)
  if (scores.computational_skills > 70) top_strengths.push('Computational Foundation');
  if (scores.proof_comfort > 70) top_strengths.push('Debugging Resilience');
  if (scores.learning_stability > 70) top_strengths.push('Learning Adaptation');
  if (careerClarity > 70) top_strengths.push('Career Clarity');

  return {
    scores,
    competitive_position,
    competitive_percentile,
    financial_pressure,
    financial_pressure_level,
    top_weaknesses,
    top_strengths,
    age,
    year: 1,
    user_id: userId,
  };
}

/**
 * Transform Year 2 CS analytics to path generator format
 * 
 * Maps CS Y2-specific analytics to the generic path generator interface
 */
export function transformCsY2Analytics(
  analytics: BScCsY2Analytics,
  userId: string,
  age: number = 20 // Default age for Year 2 students
): BScMathAnalytics {
  // Extract scores from CS Y2 analytics structure
  const scores = {
    abstraction_readiness: analytics.indices.advanced_foundations_score, // Use advanced foundations as proxy
    proof_comfort: analytics.indices.skill_building_momentum_index, // Use skill building momentum as proxy
    learning_stability: analytics.indices.research_readiness, // Use research readiness as proxy
    conceptual_understanding: analytics.indices.advanced_foundations_score, // Use advanced foundations as proxy
    computational_skills: analytics.indices.advanced_foundations_score, // Direct mapping
  };

  // Determine competitive position based on competitive positioning index
  const competitivePositioning = analytics.indices.competitive_positioning_index;
  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (competitivePositioning >= 80) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (competitivePositioning >= 70) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (competitivePositioning >= 50) {
    competitive_position = 'Top 50%';
    competitive_percentile = 50;
  } else {
    competitive_position = 'Below 50%';
    competitive_percentile = 60;
  }

  // Financial pressure from indices (Y2 uses financial_pressure_index)
  const financialPressureRaw = analytics.indices.financial_pressure_index;
  const financial_pressure = financialPressureRaw / 100; // Normalize to 0-1
  let financial_pressure_level: 'LOW' | 'MODERATE' | 'HIGH' = 'LOW';
  
  // Y2 has financial_pressure_band, so use that if available
  if (analytics.indices.financial_pressure_band === 'high') {
    financial_pressure_level = 'HIGH';
  } else if (analytics.indices.financial_pressure_band === 'moderate') {
    financial_pressure_level = 'MODERATE';
  } else {
    financial_pressure_level = 'LOW';
  }

  // Top weaknesses and strengths based on Y2 indices
  const top_weaknesses: string[] = [];
  const top_strengths: string[] = [];

  // Identify weaknesses (scores < 50)
  if (scores.computational_skills < 50) top_weaknesses.push('Advanced Foundations');
  if (scores.proof_comfort < 50) top_weaknesses.push('Skill Building Momentum');
  if (scores.learning_stability < 50) top_weaknesses.push('Research Readiness');
  if (analytics.indices.competitive_positioning_index < 50) top_weaknesses.push('Competitive Positioning');
  if (analytics.indices.trajectory_health < 50) top_weaknesses.push('Trajectory Health');

  // Identify strengths (scores > 70)
  if (scores.computational_skills > 70) top_strengths.push('Advanced Foundations');
  if (scores.proof_comfort > 70) top_strengths.push('Skill Building Momentum');
  if (scores.learning_stability > 70) top_strengths.push('Research Readiness');
  if (analytics.indices.competitive_positioning_index > 70) top_strengths.push('Competitive Positioning');
  if (analytics.indices.trajectory_health > 70) top_strengths.push('Trajectory Health');

  return {
    scores,
    competitive_position,
    competitive_percentile,
    financial_pressure,
    financial_pressure_level,
    top_weaknesses,
    top_strengths,
    age,
    year: 2,
    user_id: userId,
  };
}

/**
 * Helper function to get CS-specific values for template variable replacement
 * These will be used in the path generator to replace {{VARIABLES}} in prompts
 */
export function getCsTemplateVariables(analytics: BScCsY1Analytics): Record<string, string | number> {
  return {
    // Core scores and bands
    COMPUTATIONAL_FOUNDATION: analytics.indices.computational_foundation_score,
    COMPUTATIONAL_FOUNDATION_BAND: analytics.indices.computational_foundation_band,
    DEBUGGING_RESILIENCE: analytics.indices.debugging_resilience_score,
    DEBUGGING_RESILIENCE_BAND: analytics.indices.debugging_resilience_band,
    LEARNING_ADAPTATION: analytics.indices.learning_adaptation_score,
    LEARNING_ADAPTATION_BAND: analytics.indices.learning_adaptation_band,
    CAREER_CLARITY: analytics.indices.career_clarity,
    CAREER_CLARITY_BAND: analytics.indices.career_clarity_band,
    INTRINSIC_INTEREST: analytics.signals.intrinsic_interest,
    
    // Interest signals
    RESEARCH_INTEREST: analytics.signals.research_interest > 0.5 ? 'high' : analytics.signals.research_interest > 0.3 ? 'moderate' : 'low',
    DATA_SCIENCE_INTEREST: analytics.signals.data_science_interest > 0.5 ? 'high' : analytics.signals.data_science_interest > 0.3 ? 'moderate' : 'low',
    WEB_DEV_INTEREST: analytics.signals.web_dev_interest > 0.5 ? 'high' : analytics.signals.web_dev_interest > 0.3 ? 'moderate' : 'low',
    SOFTWARE_ENGINEERING_INTEREST: analytics.signals.software_engineering_interest > 0.5 ? 'high' : analytics.signals.software_engineering_interest > 0.3 ? 'moderate' : 'low',
    STARTUP_INTEREST: analytics.signals.startup_interest > 0.5 ? 'high' : analytics.signals.startup_interest > 0.3 ? 'moderate' : 'low',
    HIGHER_STUDIES_INTEREST: analytics.signals.higher_studies_interest > 0.5 ? 'high' : analytics.signals.higher_studies_interest > 0.3 ? 'moderate' : 'low',
    
    // Learning and problem-solving
    PROBLEM_PERSISTENCE: analytics.signals.problem_persistence > 0.7 ? 'high' : analytics.signals.problem_persistence > 0.4 ? 'moderate' : 'low',
    PROBLEM_STRUCTURING: analytics.signals.problem_structuring_entry,
    SELF_LEARNING_ACTIVITY: analytics.signals.self_learning_activity > 0.7 ? 'high' : analytics.signals.self_learning_activity > 0.4 ? 'moderate' : 'low',
    ALGORITHMIC_REASONING: analytics.signals.algorithmic_reasoning_entry,
    ABSTRACTION_DECOMPOSITION: analytics.signals.abstraction_decomposition,
    DATA_STRUCTURE_COMPREHENSION: analytics.signals.data_structure_comprehension,
    MATH_FOUNDATION: (analytics.signals.math_to_computation_linking + analytics.signals.logic_orientation) / 2,
    CONCEPTUAL_LEARNING: analytics.signals.conceptual_learning,
    VISUAL_LEARNING: analytics.signals.visual_learning,
    CREATIVE_INTEREST: analytics.signals.web_dev_interest, // Use web dev interest as proxy for creative interest
    
    // Financial
    FINANCIAL_PRESSURE_LEVEL: analytics.indices.financial_pressure_band.toUpperCase(),
    
    // Risk tolerance (derived from startup interest and financial pressure)
    RISK_TOLERANCE: analytics.signals.startup_interest > 0.6 && analytics.indices.financial_pressure_index < 50 ? 'high' :
      analytics.signals.startup_interest > 0.4 && analytics.indices.financial_pressure_index < 70 ? 'moderate' : 'low',
  };
}

/**
 * Helper function to get CS Year 2-specific values for template variable replacement
 * These will be used in the path generator to replace {{VARIABLES}} in prompts
 */
export function getCsTemplateVariablesY2(analytics: BScCsY2Analytics): Record<string, string | number> {
  return {
    // Core scores and bands
    ADVANCED_FOUNDATIONS_SCORE: analytics.indices.advanced_foundations_score,
    ADVANCED_FOUNDATIONS_BAND: analytics.indices.advanced_foundations_band,
    RESEARCH_READINESS: analytics.indices.research_readiness,
    RESEARCH_READINESS_BAND: analytics.indices.research_readiness_band,
    SKILL_BUILDING_MOMENTUM_INDEX: analytics.indices.skill_building_momentum_index,
    SKILL_BUILDING_MOMENTUM_BAND: analytics.indices.skill_building_momentum_band,
    COMPETITIVE_POSITIONING: analytics.indices.competitive_positioning_index,
    COMPETITIVE_POSITIONING_BAND: analytics.indices.competitive_positioning_band,
    TRAJECTORY_HEALTH: analytics.indices.trajectory_health,
    TRAJECTORY_STATUS: analytics.indices.trajectory_status,
    CONFIDENCE_SCORE: analytics.indices.confidence_score,
    
    // Specialization profile
    SPECIALIZATION_CLARITY: analytics.signals.specialization_clarity * 100,
    SYSTEMS_AFFINITY: analytics.primary_analytics.specialization_profile.systems,
    AI_ML_AFFINITY: analytics.primary_analytics.specialization_profile.ai_ml,
    WEB_MOBILE_AFFINITY: analytics.primary_analytics.specialization_profile.web,
    DATA_SCIENCE_AFFINITY: analytics.primary_analytics.specialization_profile.data_science,
    SECURITY_AFFINITY: analytics.primary_analytics.specialization_profile.security,
    SPECIALIZATION_ARCHETYPE: analytics.primary_analytics.specialization_profile.archetype,
    
    // Career decision
    MTECH_SCORE: analytics.indices.mtech_score,
    JOB_SCORE: analytics.indices.job_score,
    RECOMMENDED_PATH: analytics.indices.recommended_path,
    
    // Interest signals
    HIGHER_STUDIES_INTEREST: analytics.signals.higher_studies_interest > 0.5 ? 'high' : analytics.signals.higher_studies_interest > 0.3 ? 'moderate' : 'low',
    
    // Skill signals
    CODING_INTERVIEW_READINESS: analytics.signals.coding_interview_readiness > 0.7 ? 'ready' : analytics.signals.coding_interview_readiness > 0.4 ? 'getting ready' : 'needs preparation',
    MATHEMATICAL_FOUNDATION_CS: analytics.signals.mathematical_foundation_cs * 100,
    GPA_COMPETITIVE_STANDING: analytics.signals.gpa_competitive_standing > 0.7 ? 'top tier' : analytics.signals.gpa_competitive_standing > 0.4 ? 'above average' : 'average or below',
    
    // Financial
    FINANCIAL_PRESSURE_LEVEL: analytics.indices.financial_pressure_band.toUpperCase(),
    FINANCIAL_PRESSURE_INDEX: analytics.indices.financial_pressure_index,
    
    // Creative interest (use web/mobile affinity as proxy)
    CREATIVE_INTEREST: analytics.primary_analytics.specialization_profile.web,
  };
}

/**
 * Transform Year 3 CS analytics to path generator format
 * 
 * Maps CS Y3-specific analytics to the generic path generator interface
 */
export function transformCsY3Analytics(
  analytics: BScCsY3Analytics,
  userId: string,
  age: number = 21 // Default age for Year 3 students
): BScMathAnalytics {
  // Extract scores from CS Y3 analytics structure
  const scores = {
    abstraction_readiness: analytics.indices.placement_readiness_score, // Use placement readiness as proxy
    proof_comfort: analytics.indices.interview_performance_score, // Use interview performance as proxy
    learning_stability: analytics.indices.job_search_strategy_score, // Use job search strategy as proxy
    conceptual_understanding: analytics.indices.overall_placement_readiness, // Use overall placement readiness as proxy
    computational_skills: analytics.indices.placement_readiness_score, // Direct mapping
  };

  // Determine competitive position based on overall placement readiness
  const overallReadiness = analytics.indices.overall_placement_readiness;
  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (overallReadiness >= 80) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (overallReadiness >= 70) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (overallReadiness >= 50) {
    competitive_position = 'Top 50%';
    competitive_percentile = 50;
  } else {
    competitive_position = 'Below 50%';
    competitive_percentile = 60;
  }

  // Financial pressure from indices (Y3 uses financial_decision_clarity, inverted)
  const financialDecisionClarity = analytics.indices.financial_decision_clarity;
  const financial_pressure = (100 - financialDecisionClarity) / 100; // Invert: lower clarity = higher pressure
  let financial_pressure_level: 'LOW' | 'MODERATE' | 'HIGH' = 'LOW';
  
  if (analytics.indices.financial_decision_band === 'uncertain') {
    financial_pressure_level = 'HIGH';
  } else if (analytics.indices.financial_decision_band === 'moderate') {
    financial_pressure_level = 'MODERATE';
  } else {
    financial_pressure_level = 'LOW';
  }

  // Top weaknesses and strengths based on Y3 indices
  const top_weaknesses: string[] = [];
  const top_strengths: string[] = [];

  // Identify weaknesses (scores < 50)
  if (scores.computational_skills < 50) top_weaknesses.push('Placement Readiness');
  if (scores.proof_comfort < 50) top_weaknesses.push('Interview Performance');
  if (scores.learning_stability < 50) top_weaknesses.push('Job Search Strategy');
  if (analytics.indices.offer_evaluation_readiness < 50) top_weaknesses.push('Offer Evaluation');
  if (analytics.indices.career_commitment_score < 50) top_weaknesses.push('Career Commitment');

  // Identify strengths (scores > 70)
  if (scores.computational_skills > 70) top_strengths.push('Placement Readiness');
  if (scores.proof_comfort > 70) top_strengths.push('Interview Performance');
  if (scores.learning_stability > 70) top_strengths.push('Job Search Strategy');
  if (analytics.indices.offer_evaluation_readiness > 70) top_strengths.push('Offer Evaluation');
  if (analytics.indices.career_commitment_score > 70) top_strengths.push('Career Commitment');

  // Year 3 specific context for template variable replacement
  const y3Context = {
    // Specialization & Decision
    specialization_clarity: `${analytics.indices.specialization_finalization_score.toFixed(0)}%`,
    specialization_clarity_band: analytics.indices.specialization_finalization_band || 'moderate',
    decision_clarity: `${analytics.indices.career_commitment_score.toFixed(0)}%`,
    decision_confidence: `${analytics.indices.career_commitment_score.toFixed(0)}%`,
    decision_clarity_band: analytics.indices.career_commitment_band,
    math_commitment: `${analytics.indices.career_commitment_score.toFixed(0)}%`, // Using career commitment as proxy
    career_commitment_band: analytics.indices.career_commitment_band,

    // Competitive Exams (CS uses placement readiness instead)
    competitive_readiness: `${analytics.indices.placement_readiness_score.toFixed(0)}%`,
    competitive_readiness_band: analytics.indices.placement_readiness_band,
    jam_readiness: 'N/A', // Not applicable for CS
    net_readiness: 'N/A', // Not applicable for CS
    jam_confidence_tier: 'N/A',
    net_confidence_tier: 'N/A',
    exam_preparation_status: analytics.indices.placement_readiness_band,
    jam_prep_status: 'N/A',
    gate_prep_status: 'N/A',

    // Financial
    financial_feasibility: `${analytics.indices.financial_decision_clarity.toFixed(0)}%`,
    financial_feasibility_band: analytics.indices.financial_decision_band,
    pg_financial_feasibility: analytics.indices.financial_decision_band === 'clear' ? 'feasible' : 'challenging',
    family_support: 'medium', // Default, can be enhanced
    income_urgency: analytics.indices.financial_decision_band === 'uncertain' ? 'high' : 'medium',
    loan_impact: 'medium', // Default, can be enhanced
    risk_tolerance: 'medium', // Default, can be enhanced

    // Application & Portfolio
    application_readiness: `${analytics.indices.offer_evaluation_readiness.toFixed(0)}%`,
    application_readiness_band: analytics.indices.offer_evaluation_band,
    portfolio_strength: `${analytics.indices.placement_readiness_score.toFixed(0)}%`, // Using placement readiness as proxy
    portfolio_band: analytics.indices.placement_readiness_band,
    github_presence: 'Yes', // Default, can be enhanced
    coding_proficiency: analytics.indices.interview_performance_band === 'excellent' ? 'Advanced' :
      analytics.indices.interview_performance_band === 'good' ? 'Intermediate' : 'Beginner',
    research_experience: 'Some', // Default, can be enhanced

    // Research vs Industry
    research_vs_industry_clarity: `${analytics.indices.career_commitment_score.toFixed(0)}%`,
    research_vs_industry_band: analytics.indices.career_commitment_band === 'very-committed' ? 'industry' : 'unclear',
    research_interest: 'Low', // CS is typically industry-focused
    industry_interest: 'High', // CS is typically industry-focused
    phd_interest: 'Low', // CS is typically industry-focused
    industry_job_interest: 'High', // CS is typically industry-focused

    // Path Readiness
    msc_readiness: '30%', // Default for CS (typically industry-focused)
    phd_readiness: '20%', // CS is typically industry-focused
    industry_readiness: `${analytics.indices.placement_readiness_score.toFixed(0)}%`,
    teaching_readiness: '30%', // Default
    overall_transition_readiness: analytics.indices.overall_placement_readiness_band || 'medium',

    // Geographic & Mobility
    geographic_flexibility: '70%', // Default, can be enhanced
    mobility_level: 'High', // Default, can be enhanced
    location_constraints: 'Low', // Default, can be enhanced

    // Pressure & Anxiety
    decision_anxiety: `${analytics.indices.career_commitment_score.toFixed(0)}%`,
    time_pressure: analytics.indices.decision_anxiety_index > 70 ? 'high' : 'medium', // Using decision_anxiety_index (inverted)
    decision_paralysis: analytics.indices.decision_anxiety_index < 30 ? 'high' : 'low', // Lower anxiety = higher paralysis
    support_system: 'medium', // Default, can be enhanced
    primary_worries: 'Placement, Interview Performance', // Default, can be enhanced
    pressure_tolerance: analytics.indices.financial_decision_band === 'clear' ? 'High' : 'Medium',
    computational_readiness: `${analytics.indices.placement_readiness_score.toFixed(0)}%`,
    data_science_orientation: analytics.indices.placement_readiness_score > 60 ? 'High' : 'Medium',
    finance_interest: 'Low', // Default for CS
    teaching_interest: 'Low', // Default for CS
  };

  return {
    scores,
    competitive_position,
    competitive_percentile,
    financial_pressure,
    financial_pressure_level,
    top_weaknesses,
    top_strengths,
    age,
    year: 3,
    user_id: userId,
    y3Context,
  };
}

/**
 * Helper function to get CS Year 3-specific values for template variable replacement
 * These will be used in the path generator to replace {{VARIABLES}} in prompts
 */
export function getCsTemplateVariablesY3(analytics: BScCsY3Analytics): Record<string, string | number> {
  return {
    // Core scores and bands
    PLACEMENT_READINESS_SCORE: analytics.indices.placement_readiness_score,
    PLACEMENT_READINESS_BAND: analytics.indices.placement_readiness_band,
    INTERVIEW_PERFORMANCE_SCORE: analytics.indices.interview_performance_score,
    INTERVIEW_PERFORMANCE_BAND: analytics.indices.interview_performance_band,
    JOB_SEARCH_STRATEGY_SCORE: analytics.indices.job_search_strategy_score,
    JOB_SEARCH_STRATEGY_BAND: analytics.indices.job_search_strategy_band,
    OFFER_EVALUATION_READINESS: analytics.indices.offer_evaluation_readiness,
    OFFER_EVALUATION_BAND: analytics.indices.offer_evaluation_band,
    OVERALL_PLACEMENT_READINESS: analytics.indices.overall_placement_readiness,
    OVERALL_PLACEMENT_BAND: analytics.indices.overall_placement_readiness_band,
    CONFIDENCE_SCORE: analytics.indices.confidence_score,
    
    // Career commitment
    CAREER_COMMITMENT_SCORE: analytics.indices.career_commitment_score,
    CAREER_COMMITMENT_BAND: analytics.indices.career_commitment_band,
    
    // Specialization finalization
    SPECIALIZATION_FINALIZATION_SCORE: analytics.indices.specialization_finalization_score,
    SPECIALIZATION_FINALIZATION_BAND: analytics.indices.specialization_finalization_band,
    SPECIALIZATION_CHOICE: analytics.primary_analytics.specialization_finalization.specialization_choice,
    
    // Financial decisions
    FINANCIAL_DECISION_CLARITY: analytics.indices.financial_decision_clarity,
    FINANCIAL_DECISION_BAND: analytics.indices.financial_decision_band,
    FINANCIAL_PRESSURE_LEVEL: analytics.primary_analytics.financial_decision.pressure_level.toUpperCase(),
    
    // M.Tech vs Job recommendation
    MTECH_JOB_RECOMMENDATION: 'Consider both M.Tech and job opportunities based on your profile',
    
    // Placement signals
    CODING_INTERVIEW_READINESS: analytics.signals.coding_interview_readiness > 0.7 ? 'ready' : analytics.signals.coding_interview_readiness > 0.4 ? 'getting ready' : 'needs preparation',
    SYSTEM_DESIGN_READINESS: analytics.signals.system_design_readiness > 0.7 ? 'comfortable' : analytics.signals.system_design_readiness > 0.4 ? 'learning' : 'needs work',
    PORTFOLIO_STRENGTH: analytics.signals.portfolio_strength > 0.7 ? 'strong' : analytics.signals.portfolio_strength > 0.4 ? 'moderate' : 'needs building',
    INTERVIEW_ROUNDS_CLEARED: analytics.signals.interview_rounds_cleared > 0.7 ? 'multiple' : analytics.signals.interview_rounds_cleared > 0.4 ? 'some' : 'none',
    JOB_OFFERS_RECEIVED: analytics.signals.job_offers_received > 0.7 ? 'multiple' : analytics.signals.job_offers_received > 0.4 ? 'one' : 'none',
    
    // Decision anxiety
    DECISION_ANXIETY_LEVEL: analytics.indices.decision_anxiety_band,
    DECISION_ANXIETY_INDEX: analytics.indices.decision_anxiety_index,
    
    // Career commitment signals
    TECH_CAREER_COMMITMENT: analytics.signals.tech_career_commitment > 0.7 ? 'very committed' : analytics.signals.tech_career_commitment > 0.4 ? 'committed' : 'uncertain',
    MTECH_CONSIDERATION: analytics.signals.mtech_consideration > 0.7 ? 'actively considering' : analytics.signals.mtech_consideration > 0.4 ? 'considering' : 'not considering',
    
    // Specialization signals
    SPECIALIZATION_CONFIDENCE: analytics.signals.specialization_confidence > 0.7 ? 'very confident' : analytics.signals.specialization_confidence > 0.4 ? 'confident' : 'not confident',
    SKILLS_SPECIALIZATION_ALIGNMENT: analytics.signals.skills_specialization_alignment > 0.7 ? 'well aligned' : analytics.signals.skills_specialization_alignment > 0.4 ? 'moderately aligned' : 'not aligned',
  };
}

