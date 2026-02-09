/**
 * Transform B.Sc Mathematics Analytics to Path Generator Format
 * 
 * Converts analytics from the analytics API to the format expected by
 * career path generators (when implemented)
 */

import type { BScMathY1Analytics } from '@/lib/analytics/bsc-math-y1-analytics';
import type { BScMathY2Analytics } from '@/lib/analytics/bsc-math-y2-analytics';
import type { BScMathY3Analytics } from '@/lib/analytics/bsc-math-y3-analytics';
import type { BScMathAnalytics } from './bscMathPathGenerator';

/**
 * Re-export the BScMathAnalytics type from path generator
 * This ensures type consistency across the codebase
 */
export type { BScMathAnalytics } from './bscMathPathGenerator';

// Remove the duplicate interface - use the one from bscMathPathGenerator instead
// The interface below was causing type conflicts
/*
export interface BScMathAnalytics {
  scores: {
    abstraction_readiness: number;
    proof_comfort: number;
    learning_stability: number;
    conceptual_understanding: number;
    computational_skills: number;
  };
  competitive_position: string;
  competitive_percentile: number;
  financial_pressure: number;
  financial_pressure_level: 'LOW' | 'MODERATE' | 'HIGH';
  top_weaknesses: string[];
  top_strengths: string[];
  age: number;
  year: 1 | 2 | 3;
  user_id: string;
  
  // Year 2 specific context (optional, populated only for Year 2)
  y2Context?: {
    // Specialization & Research
    specialization_clarity: string; // percentage as string
    research_readiness: string;
    research_orientation: string;
    teaching_interest: string;
    academic_path_commitment: string;
    masters_intention: string;
    mentorship_seeking: string;
    
    // Computational & Skills
    computational_readiness: string;
    applied_math_affinity: string;
    data_science_orientation: string;
    statistics_data_science_orientation: string;
    cs_interdisciplinary: string;
    finance_interdisciplinary: string;
    portfolio_status: string;
    coding_proficiency: string;
    skill_building_momentum: string;
    skill_investment_level: string;
    self_learning_activity: string;
    autonomous_learning: string;
    
    // Competitive
    competitive_readiness: string;
    exam_preparation: string;
    exam_preparation_intensity: string;
    top_tier_confidence: string;
    stress_resilience: string;
    
    // Financial & Timeline
    stipend_acceptance: string;
    family_support: string;
    career_timeline_patience: string;
    financial_independence_urgency: string;
  };
  
  // Year 3 specific context (optional, populated only for Year 3)
  y3Context?: {
    // Specialization & Decision
    specialization_clarity: string; // percentage as string
    specialization_clarity_band: string;
    decision_clarity: string;
    decision_confidence: string;
    decision_clarity_band: string;
    math_commitment: string;
    career_commitment_band: string;
    
    // Competitive Exams
    competitive_readiness: string;
    competitive_readiness_band: string;
    jam_readiness: string;
    net_readiness: string;
    jam_confidence_tier: string;
    net_confidence_tier: string;
    exam_preparation_status: string;
    
    // Financial
    financial_feasibility: string;
    financial_feasibility_band: string;
    pg_financial_feasibility: string;
    family_support: string;
    income_urgency: string;
    loan_impact: string;
    risk_tolerance: string;
    
    // Application & Portfolio
    application_readiness: string;
    application_readiness_band: string;
    portfolio_strength: string;
    portfolio_band: string;
    github_presence: string;
    coding_proficiency: string;
    research_experience: string;
    
    // Research vs Industry
    research_vs_industry_clarity: string;
    research_vs_industry_band: string;
    research_interest: string;
    industry_interest: string;
    phd_interest: string;
    industry_job_interest: string;
    
    // Path Readiness
    msc_readiness: string;
    phd_readiness: string;
    industry_readiness: string;
    teaching_readiness: string;
    overall_transition_readiness: string;
    
    // Geographic & Mobility
    geographic_flexibility: string;
    mobility_level: string;
    location_constraints: string;
    
    // Pressure & Anxiety
    decision_anxiety: string;
    time_pressure: string;
    decision_paralysis: string;
    support_system: string;
    primary_worries: string;
  };
}

/**
 * Transform Year 1 analytics to path generator format
 */
export function transformY1Analytics(
  analytics: BScMathY1Analytics,
  userId: string,
  age: number = 19 // Default age for Year 1 students
): BScMathAnalytics {
  // Extract scores from analytics structure
  const scores = {
    abstraction_readiness: analytics.indices.abstraction_readiness,
    proof_comfort: analytics.indices.proof_comfort,
    learning_stability: analytics.indices.learning_stability,
    conceptual_understanding: analytics.indices.abstraction_readiness, // Use abstraction as proxy for conceptual understanding
    computational_skills: analytics.signals.procedural_computation_focus * 100, // Convert to 0-100 scale
  };

  // Determine competitive position based on abstraction readiness
  const abstractionReadiness = scores.abstraction_readiness;
  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (abstractionReadiness >= 80) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (abstractionReadiness >= 70) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (abstractionReadiness >= 50) {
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
  
  if (financial_pressure >= 0.7) {
    financial_pressure_level = 'HIGH';
  } else if (financial_pressure >= 0.4) {
    financial_pressure_level = 'MODERATE';
  }

  // Top weaknesses and strengths
  const top_weaknesses: string[] = [];
  const top_strengths: string[] = [];

  // Identify weaknesses (scores < 50)
  if (scores.abstraction_readiness < 50) top_weaknesses.push('Abstraction Readiness');
  if (scores.proof_comfort < 50) top_weaknesses.push('Proof Comfort');
  if (scores.learning_stability < 50) top_weaknesses.push('Learning Stability');
  if (scores.conceptual_understanding < 50) top_weaknesses.push('Conceptual Understanding');
  if (scores.computational_skills < 50) top_weaknesses.push('Computational Skills');

  // Identify strengths (scores > 70)
  if (scores.abstraction_readiness > 70) top_strengths.push('Abstraction Readiness');
  if (scores.proof_comfort > 70) top_strengths.push('Proof Comfort');
  if (scores.learning_stability > 70) top_strengths.push('Learning Stability');
  if (scores.conceptual_understanding > 70) top_strengths.push('Conceptual Understanding');
  if (scores.computational_skills > 70) top_strengths.push('Computational Skills');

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
 * Transform Year 2 analytics to path generator format
 */
export function transformY2Analytics(
  analytics: BScMathY2Analytics,
  userId: string,
  age: number = 20 // Default age for Year 2 students
): BScMathAnalytics {
  // Extract scores from Year 2 analytics
  const scores = {
    abstraction_readiness: analytics.indices.abstraction_readiness,
    proof_comfort: analytics.indices.proof_comfort,
    learning_stability: analytics.indices.learning_stability,
    conceptual_understanding: analytics.indices.abstraction_readiness, // Use abstraction as proxy
    computational_skills: analytics.indices.computational_readiness_index,
  };

  // Determine competitive position based on multiple factors
  const competitiveScore = (
    analytics.indices.competitive_readiness_index * 0.4 +
    analytics.indices.research_readiness_index * 0.3 +
    analytics.indices.abstraction_readiness * 0.3
  ) / 100;

  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (competitiveScore >= 0.8) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (competitiveScore >= 0.7) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (competitiveScore >= 0.5) {
    competitive_position = 'Top 50%';
    competitive_percentile = 50;
  } else {
    competitive_position = 'Below 50%';
    competitive_percentile = 60;
  }

  // Financial pressure from Year 2 indices (enhanced)
  const financialPressureRaw = analytics.indices.financial_pressure_index;
  const financial_pressure = financialPressureRaw / 100; // Normalize to 0-1
  let financial_pressure_level: 'LOW' | 'MODERATE' | 'HIGH' = 'LOW';
  
  if (financial_pressure >= 0.7) {
    financial_pressure_level = 'HIGH';
  } else if (financial_pressure >= 0.4) {
    financial_pressure_level = 'MODERATE';
  }

  // Top weaknesses and strengths from Year 2 indices
  const top_weaknesses: string[] = [];
  const top_strengths: string[] = [];

  // Identify weaknesses (scores < 50)
  if (scores.abstraction_readiness < 50) top_weaknesses.push('Abstraction Readiness');
  if (scores.proof_comfort < 50) top_weaknesses.push('Proof Comfort');
  if (scores.learning_stability < 50) top_weaknesses.push('Learning Stability');
  if (scores.conceptual_understanding < 50) top_weaknesses.push('Conceptual Understanding');
  if (scores.computational_skills < 50) top_weaknesses.push('Computational Skills');
  if (analytics.indices.specialization_clarity_index < 50) top_weaknesses.push('Specialization Clarity');
  if (analytics.indices.research_readiness_index < 50) top_weaknesses.push('Research Readiness');

  // Identify strengths (scores > 70)
  if (scores.abstraction_readiness > 70) top_strengths.push('Abstraction Readiness');
  if (scores.proof_comfort > 70) top_strengths.push('Proof Comfort');
  if (scores.learning_stability > 70) top_strengths.push('Learning Stability');
  if (scores.conceptual_understanding > 70) top_strengths.push('Conceptual Understanding');
  if (scores.computational_skills > 70) top_strengths.push('Computational Skills');
  if (analytics.indices.specialization_clarity_index > 70) top_strengths.push('Specialization Clarity');
  if (analytics.indices.research_readiness_index > 70) top_strengths.push('Research Readiness');
  if (analytics.indices.computational_readiness_index > 70) top_strengths.push('Computational Readiness');

  // Year 2 specific context for template variable replacement
  const y2Context = {
    // Specialization & Research
    specialization_clarity: `${analytics.indices.specialization_clarity_index.toFixed(0)}%`,
    research_readiness: `${analytics.indices.research_readiness_index.toFixed(0)}%`,
    research_orientation: analytics.signals.research_orientation > 0.5 ? 'High' : analytics.signals.research_orientation > 0.3 ? 'Moderate' : 'Low',
    teaching_interest: analytics.signals.teaching_interest > 0.5 ? 'High' : analytics.signals.teaching_interest > 0.3 ? 'Moderate' : 'Low',
    academic_path_commitment: `${analytics.indices.academic_path_commitment_index.toFixed(0)}%`,
    masters_intention: analytics.signals.masters_intention > 0.5 ? 'Yes' : analytics.signals.masters_intention > 0.3 ? 'Considering' : 'No',
    mentorship_seeking: `${analytics.indices.mentorship_seeking_index.toFixed(0)}%`,
    
    // Computational & Skills
    computational_readiness: `${analytics.indices.computational_readiness_index.toFixed(0)}%`,
    applied_math_affinity: analytics.signals.applied_math_affinity > 0.5 ? 'High' : analytics.signals.applied_math_affinity > 0.3 ? 'Moderate' : 'Low',
    data_science_orientation: analytics.signals.data_science_orientation > 0.5 ? 'High' : analytics.signals.data_science_orientation > 0.3 ? 'Moderate' : 'Low',
    statistics_data_science_orientation: analytics.signals.statistics_data_science_orientation > 0.5 ? 'High' : analytics.signals.statistics_data_science_orientation > 0.3 ? 'Moderate' : 'Low',
    cs_interdisciplinary: analytics.signals.cs_interdisciplinary > 0.5 ? 'High' : analytics.signals.cs_interdisciplinary > 0.3 ? 'Moderate' : 'Low',
    finance_interdisciplinary: analytics.signals.finance_interdisciplinary > 0.5 ? 'High' : analytics.signals.finance_interdisciplinary > 0.3 ? 'Moderate' : 'Low',
    portfolio_status: analytics.computational_profile.portfolio_status === 'developed' ? 'Developed' : analytics.computational_profile.portfolio_status === 'developing' ? 'Developing' : 'None',
    coding_proficiency: analytics.signals.coding_proficiency > 0.5 ? 'Advanced' : analytics.signals.coding_proficiency > 0.3 ? 'Intermediate' : analytics.signals.coding_proficiency > 0.1 ? 'Beginner' : 'None',
    skill_building_momentum: `${analytics.indices.skill_building_momentum_index.toFixed(0)}%`,
    skill_investment_level: analytics.signals.skill_investment_level > 0.5 ? 'High' : analytics.signals.skill_investment_level > 0.3 ? 'Moderate' : 'Low',
    self_learning_activity: analytics.signals.self_learning_activity > 0.5 ? 'High' : analytics.signals.self_learning_activity > 0.3 ? 'Moderate' : 'Low',
    autonomous_learning: analytics.signals.autonomous_learning > 0.5 ? 'High' : analytics.signals.autonomous_learning > 0.3 ? 'Moderate' : 'Low',
    
    // Competitive
    competitive_readiness: `${analytics.indices.competitive_readiness_index.toFixed(0)}%`,
    exam_preparation: `${analytics.indices.exam_preparation_index.toFixed(0)}%`,
    exam_preparation_intensity: analytics.signals.exam_preparation_intensity > 0.5 ? 'High' : analytics.signals.exam_preparation_intensity > 0.3 ? 'Moderate' : 'Low',
    top_tier_confidence: analytics.signals.top_tier_confidence > 0.5 ? 'High' : analytics.signals.top_tier_confidence > 0.3 ? 'Moderate' : 'Low',
    stress_resilience: analytics.signals.stress_resilience > 0.5 ? 'High' : analytics.signals.stress_resilience > 0.3 ? 'Moderate' : 'Low',
    
    // Financial & Timeline
    stipend_acceptance: analytics.signals.stipend_acceptance > 0.5 ? 'Yes' : analytics.signals.stipend_acceptance > 0.3 ? 'Maybe' : 'No',
    family_support: analytics.signals.family_financial_support > 0.5 ? 'High' : analytics.signals.family_financial_support > 0.3 ? 'Moderate' : 'Low',
    career_timeline_patience: analytics.signals.career_timeline_patience > 0.5 ? 'High' : analytics.signals.career_timeline_patience > 0.3 ? 'Moderate' : 'Low',
    financial_independence_urgency: analytics.signals.financial_independence_urgency > 0.5 ? 'High' : analytics.signals.financial_independence_urgency > 0.3 ? 'Moderate' : 'Low',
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
    year: 2,
    user_id: userId,
    y2Context,
  };
}

/**
 * Transform Year 3 analytics to path generator format
 * TODO: Enhance in Phase 6 when career stimulation paths are implemented
 */
export function transformY3Analytics(
  analytics: BScMathY3Analytics,
  userId: string,
  age: number = 21 // Default age for Year 3 students
): BScMathAnalytics {
  // Extract scores from Year 3 analytics
  const scores = {
    abstraction_readiness: analytics.indices.specialization_clarity_score, // Use specialization clarity as proxy
    proof_comfort: analytics.indices.career_commitment_score, // Use commitment as proxy for proof comfort
    learning_stability: analytics.indices.application_readiness_score, // Use application readiness as proxy
    conceptual_understanding: analytics.indices.specialization_clarity_score, // Use specialization clarity as proxy
    computational_skills: analytics.indices.application_readiness_score, // Use application readiness as proxy
  };

  // Determine competitive position based on competitive readiness
  const competitiveScore = analytics.indices.competitive_readiness_score;
  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (competitiveScore >= 80) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (competitiveScore >= 70) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (competitiveScore >= 50) {
    competitive_position = 'Top 50%';
    competitive_percentile = 50;
  } else {
    competitive_position = 'Below 50%';
    competitive_percentile = 60;
  }

  // Financial pressure from Year 3 financial feasibility
  const financialPressureRaw = analytics.indices.financial_feasibility_score;
  const financial_pressure = (100 - financialPressureRaw) / 100; // Invert: higher feasibility = lower pressure
  let financial_pressure_level: 'LOW' | 'MODERATE' | 'HIGH' = 'LOW';
  
  if (financial_pressure >= 0.7) {
    financial_pressure_level = 'HIGH';
  } else if (financial_pressure >= 0.4) {
    financial_pressure_level = 'MODERATE';
  }

  // Top weaknesses and strengths from Year 3 indices
  const top_weaknesses: string[] = [];
  const top_strengths: string[] = [];

  // Identify weaknesses (scores < 50)
  if (analytics.indices.specialization_clarity_score < 50) top_weaknesses.push('Specialization Clarity');
  if (analytics.indices.competitive_readiness_score < 50) top_weaknesses.push('Competitive Readiness');
  if (analytics.indices.application_readiness_score < 50) top_weaknesses.push('Application Readiness');
  if (analytics.indices.career_commitment_score < 50) top_weaknesses.push('Career Commitment');
  if (analytics.indices.decision_confidence_score < 50) top_weaknesses.push('Decision Confidence');

  // Identify strengths (scores > 70)
  if (analytics.indices.specialization_clarity_score > 70) top_strengths.push('Specialization Clarity');
  if (analytics.indices.competitive_readiness_score > 70) top_strengths.push('Competitive Readiness');
  if (analytics.indices.application_readiness_score > 70) top_strengths.push('Application Readiness');
  if (analytics.indices.career_commitment_score > 70) top_strengths.push('Career Commitment');
  if (analytics.indices.decision_confidence_score > 70) top_strengths.push('Decision Confidence');
  if (analytics.indices.research_vs_industry_clarity > 70) top_strengths.push('Research/Industry Clarity');

  // Year 3 specific context for template variable replacement
  const y3Context = {
    // Specialization & Decision
    specialization_clarity: `${analytics.indices.specialization_clarity_score.toFixed(0)}%`,
    specialization_clarity_band: analytics.indices.specialization_clarity_band,
    decision_clarity: `${analytics.indices.decision_confidence_score.toFixed(0)}%`,
    decision_confidence: `${analytics.indices.decision_confidence_score.toFixed(0)}%`,
    decision_clarity_band: analytics.indices.decision_confidence_band,
    math_commitment: `${analytics.indices.career_commitment_score.toFixed(0)}%`,
    career_commitment_band: analytics.indices.career_commitment_band,
    
    // Competitive Exams
    competitive_readiness: `${analytics.indices.competitive_readiness_score.toFixed(0)}%`,
    competitive_readiness_band: analytics.indices.competitive_readiness_band,
    jam_readiness: `${analytics.jam_net_readiness.jam_readiness_score.toFixed(0)}%`,
    net_readiness: `${analytics.jam_net_readiness.net_readiness_score.toFixed(0)}%`,
    jam_confidence_tier: analytics.jam_net_readiness.jam_confidence_tier,
    net_confidence_tier: analytics.jam_net_readiness.net_confidence_tier,
    jam_prep_status: analytics.jam_net_readiness.overall_readiness,
    gate_prep_status: analytics.jam_net_readiness.net_readiness_score > 50 ? 'Building' : 'Not Started',
    exam_preparation_status: analytics.jam_net_readiness.overall_readiness,
    
    // Financial
    financial_feasibility: `${analytics.indices.financial_feasibility_score.toFixed(0)}%`,
    financial_feasibility_band: analytics.indices.financial_feasibility_band,
    pg_financial_feasibility: analytics.financial_feasibility.pg_financial_feasibility,
    family_support: analytics.financial_feasibility.family_support_level,
    income_urgency: analytics.financial_feasibility.income_urgency_level.replace(/_/g, ' '),
    loan_impact: analytics.financial_feasibility.loan_impact,
    risk_tolerance: analytics.financial_feasibility.risk_tolerance,
    
    // Application & Portfolio
    application_readiness: `${analytics.indices.application_readiness_score.toFixed(0)}%`,
    application_readiness_band: analytics.indices.application_readiness_band,
    portfolio_strength: `${analytics.application_portfolio.portfolio_strength_score.toFixed(0)}%`,
    portfolio_band: analytics.application_portfolio.portfolio_band,
    github_presence: analytics.application_portfolio.github_presence,
    coding_proficiency: analytics.application_portfolio.skill_gaps.includes('Coding/Programming') ? 'Low' : 'Medium',
    research_experience: analytics.application_portfolio.skill_gaps.includes('Research Experience') ? 'None' : 'Some',
    
    // Research vs Industry
    research_vs_industry_clarity: `${analytics.indices.research_vs_industry_clarity.toFixed(0)}%`,
    research_vs_industry_band: analytics.indices.research_vs_industry_band,
    research_interest: analytics.indices.research_vs_industry_band.includes('research') ? 'High' : 
      analytics.indices.research_vs_industry_band.includes('industry') ? 'Low' : 'Medium',
    industry_interest: analytics.indices.research_vs_industry_band.includes('industry') ? 'High' : 
      analytics.indices.research_vs_industry_band.includes('research') ? 'Low' : 'Medium',
    phd_interest: analytics.path_readiness.phd_readiness_score > 70 ? 'Very High' :
      analytics.path_readiness.phd_readiness_score > 50 ? 'High' :
      analytics.path_readiness.phd_readiness_score > 30 ? 'Medium' : 'Low',
    industry_job_interest: analytics.path_readiness.industry_readiness_score > 70 ? 'High' :
      analytics.path_readiness.industry_readiness_score > 50 ? 'Medium' : 'Low',
    
    // Path Readiness
    msc_readiness: `${analytics.path_readiness.msc_readiness_score.toFixed(0)}%`,
    phd_readiness: `${analytics.path_readiness.phd_readiness_score.toFixed(0)}%`,
    industry_readiness: `${analytics.path_readiness.industry_readiness_score.toFixed(0)}%`,
    teaching_readiness: `${analytics.path_readiness.teaching_readiness_score.toFixed(0)}%`,
    teaching_interest: analytics.path_readiness.teaching_readiness_score > 70 ? 'High' :
      analytics.path_readiness.teaching_readiness_score > 50 ? 'Medium' : 'Low',
    overall_transition_readiness: analytics.path_readiness.overall_transition_readiness.replace(/_/g, ' '),
    
    // Geographic & Mobility
    geographic_flexibility: `${analytics.indices.geographic_flexibility_score.toFixed(0)}%`,
    mobility_level: analytics.indices.geographic_flexibility_score > 70 ? 'High' :
      analytics.indices.geographic_flexibility_score > 40 ? 'Medium' : 'Low',
    location_constraints: analytics.indices.geographic_flexibility_score < 40 ? 'High' :
      analytics.indices.geographic_flexibility_score < 70 ? 'Medium' : 'None',
    
    // Pressure & Anxiety
    decision_anxiety: `${analytics.indices.decision_confidence_score.toFixed(0)}%`,
    time_pressure: analytics.decision_clarity.time_pressure_level.replace(/_/g, ' '),
    decision_paralysis: analytics.decision_clarity.decision_paralysis_level,
    support_system: analytics.decision_clarity.support_system_strength,
    primary_worries: analytics.decision_clarity.primary_worries.length > 0 
      ? analytics.decision_clarity.primary_worries.map(w => w.replace(/_/g, ' ')).join(', ')
      : 'None',
    pressure_tolerance: analytics.financial_feasibility.risk_tolerance === 'high' ? 'High' :
      analytics.financial_feasibility.risk_tolerance === 'medium' ? 'Medium' : 'Low',
    
    // Additional computed fields
    computational_readiness: `${analytics.indices.application_readiness_score.toFixed(0)}%`, // Use application readiness as proxy
    data_science_orientation: analytics.path_readiness.industry_readiness_score > 70 ? 'High' : 
      analytics.path_readiness.industry_readiness_score > 50 ? 'Medium' : 'Low',
    finance_interest: analytics.path_readiness.industry_readiness_score > 60 ? 'High' : 
      analytics.path_readiness.industry_readiness_score > 40 ? 'Medium' : 'Low',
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


