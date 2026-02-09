/**
 * Transform B.Sc Physics Analytics to Path Generator Format
 * 
 * Converts analytics from the analytics API to the format expected by
 * bscPhysicsPathGenerator (BScPhysicsAnalytics interface)
 */

import type { BScPhysicsAnalytics } from './bscPhysicsPathGenerator';
import type { BScPhysicsY1Analytics } from '@/lib/analytics/bsc-physics-y1-analytics';
import type { BScPhysicsY2Analytics } from '@/lib/analytics/bsc-physics-y2-analytics';
import type { BScPhysicsY3Analytics } from '@/lib/analytics/bsc-physics-y3-analytics';

/**
 * Transform Year 1 analytics to path generator format
 */
export function transformY1Analytics(
  analytics: BScPhysicsY1Analytics,
  userId: string,
  age: number = 19 // Default age for Year 1 students
): BScPhysicsAnalytics {
  // Extract scores from new structure
  const scores = {
    math_readiness: analytics.indices.math_readiness,
    research_engagement: analytics.signals.research_interest * 100,
    experimental_score: analytics.indices.experimental_score,
    theoretical_understanding: analytics.indices.theoretical_score,
    computational_skills: analytics.indices.mathematical_score, // Use mathematical_score as proxy for computational skills in Y1
  };

  // Determine competitive position
  const mathReadiness = scores.math_readiness;
  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (mathReadiness >= 80) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (mathReadiness >= 70) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (mathReadiness >= 50) {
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
  if (scores.math_readiness < 50) top_weaknesses.push('Math Readiness');
  if (scores.research_engagement < 50) top_weaknesses.push('Research Engagement');
  if (scores.experimental_score < 50) top_weaknesses.push('Experimental Skills');
  if (scores.theoretical_understanding < 50) top_weaknesses.push('Theoretical Understanding');
  if (scores.computational_skills < 50) top_weaknesses.push('Computational Skills');

  // Identify strengths (scores > 70)
  if (scores.math_readiness > 70) top_strengths.push('Math Readiness');
  if (scores.research_engagement > 70) top_strengths.push('Research Engagement');
  if (scores.experimental_score > 70) top_strengths.push('Experimental Skills');
  if (scores.theoretical_understanding > 70) top_strengths.push('Theoretical Understanding');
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
  analytics: BScPhysicsY2Analytics,
  userId: string,
  age: number = 20 // Default age for Year 2 students
): BScPhysicsAnalytics {
  // Extract scores from new structure
  const scores = {
    math_readiness: analytics.indices.advanced_foundations_score,
    research_engagement: analytics.signals.research_engagement * 100,
    experimental_score: analytics.indices.experimental_score,
    theoretical_understanding: analytics.indices.theoretical_score,
    computational_skills: analytics.indices.computational_score,
  };

  // Determine competitive position from percentile estimate
  const percentile = analytics.indices.competitive_percentile_estimate;
  let competitive_position = 'Top 50%';
  let competitive_percentile = percentile;

  if (percentile <= 5) {
    competitive_position = 'Top 5%';
    competitive_percentile = 5;
  } else if (percentile <= 20) {
    competitive_position = 'Top 20%';
    competitive_percentile = 20;
  } else if (percentile <= 40) {
    competitive_position = 'Top 40%';
    competitive_percentile = 40;
  } else {
    competitive_position = 'Below 40%';
    competitive_percentile = 50;
  }

  // Financial pressure from signals
  const financialPressureRaw = analytics.signals.financial_pressure * 100;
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
  if (scores.math_readiness < 50) top_weaknesses.push('Math Readiness');
  if (scores.research_engagement < 50) top_weaknesses.push('Research Engagement');
  if (scores.experimental_score < 50) top_weaknesses.push('Experimental Skills');
  if (scores.theoretical_understanding < 50) top_weaknesses.push('Theoretical Understanding');
  if (scores.computational_skills < 50) top_weaknesses.push('Computational Skills');

  // Identify strengths (scores > 70)
  if (scores.math_readiness > 70) top_strengths.push('Math Readiness');
  if (scores.research_engagement > 70) top_strengths.push('Research Engagement');
  if (scores.experimental_score > 70) top_strengths.push('Experimental Skills');
  if (scores.theoretical_understanding > 70) top_strengths.push('Theoretical Understanding');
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
    year: 2,
    user_id: userId,
  };
}

/**
 * Transform Year 3 analytics to path generator format
 */
export function transformY3Analytics(
  analytics: BScPhysicsY3Analytics,
  userId: string,
  age: number = 21 // Default age for Year 3 students
): BScPhysicsAnalytics {
  // Extract scores from Year 3 indices
  const scores = {
    math_readiness: analytics.indices.competitive_readiness_score, // Use competitive readiness as proxy
    research_engagement: analytics.indices.research_vs_industry_clarity,
    experimental_score: analytics.indices.application_readiness_score, // Use application readiness as proxy
    theoretical_understanding: analytics.indices.specialization_clarity_score,
    computational_skills: analytics.indices.application_readiness_score, // Use application readiness as proxy
  };

  // Determine competitive position from JAM/GATE readiness
  const jamReadiness = analytics.jam_gate_readiness.jam_readiness_score;
  const gateReadiness = analytics.jam_gate_readiness.gate_readiness_score;
  const maxReadiness = Math.max(jamReadiness, gateReadiness);
  
  let competitive_position = 'Top 50%';
  let competitive_percentile = 50;

  if (maxReadiness >= 80) {
    competitive_position = 'Top 10%';
    competitive_percentile = 10;
  } else if (maxReadiness >= 70) {
    competitive_position = 'Top 25%';
    competitive_percentile = 25;
  } else if (maxReadiness >= 50) {
    competitive_position = 'Top 50%';
    competitive_percentile = 50;
  } else {
    competitive_position = 'Below 50%';
    competitive_percentile = 60;
  }

  // Financial pressure from financial feasibility
  const financialFeasibility = analytics.indices.financial_feasibility_score;
  const financial_pressure = (100 - financialFeasibility) / 100; // Invert: lower feasibility = higher pressure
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
  if (scores.math_readiness < 50) top_weaknesses.push('Competitive Readiness');
  if (scores.research_engagement < 50) top_weaknesses.push('Research Clarity');
  if (scores.experimental_score < 50) top_weaknesses.push('Application Readiness');
  if (scores.theoretical_understanding < 50) top_weaknesses.push('Specialization Clarity');
  if (scores.computational_skills < 50) top_weaknesses.push('Application Readiness');

  // Identify strengths (scores > 70)
  if (scores.math_readiness > 70) top_strengths.push('Competitive Readiness');
  if (scores.research_engagement > 70) top_strengths.push('Research Clarity');
  if (scores.experimental_score > 70) top_strengths.push('Application Readiness');
  if (scores.theoretical_understanding > 70) top_strengths.push('Specialization Clarity');
  if (scores.computational_skills > 70) top_strengths.push('Application Readiness');

  // Extract Year 3 specific fields from analytics
  const jam_prep_status = 
    analytics.indices.jam_gate_readiness.jam_readiness_score >= 60 ? 'Ready' :
    analytics.indices.jam_gate_readiness.jam_readiness_score >= 30 ? 'Building' : 'Not started';
  
  const gate_prep_status = 
    analytics.indices.jam_gate_readiness.gate_readiness_score >= 60 ? 'Ready' :
    analytics.indices.jam_gate_readiness.gate_readiness_score >= 30 ? 'Building' : 'Not started';
  
  const decision_clarity = 
    analytics.indices.decision_confidence_score >= 70 ? 'Very clear' :
    analytics.indices.decision_confidence_score >= 40 ? 'Somewhat clear' : 'Unclear';
  
  const income_urgency = 
    analytics.financial_feasibility.income_urgency_level === 'very_high' ? 'Very high' :
    analytics.financial_feasibility.income_urgency_level === 'high' ? 'High' :
    analytics.financial_feasibility.income_urgency_level === 'medium' ? 'Medium' : 'Low';
  
  const teaching_interest = 
    analytics.signals.teaching_interest > 0.5 ? 'High' :
    analytics.signals.teaching_interest > 0.3 ? 'Moderate' : 'Low';
  
  const coding_skills = 
    analytics.signals.coding_proficiency_high > 0.5 ? 'Advanced' :
    analytics.signals.coding_proficiency_medium > 0.5 ? 'Intermediate' :
    analytics.signals.coding_proficiency_low > 0.5 ? 'Beginner' : 'None';
  
  const skills = [
    analytics.signals.skill_coding > 0.3 ? 'Coding' : null,
    analytics.signals.skill_data_analysis > 0.3 ? 'Data Analysis' : null,
    analytics.signals.skill_scientific_writing > 0.3 ? 'Scientific Writing' : null,
    analytics.signals.skill_teaching > 0.3 ? 'Teaching' : null,
  ].filter(Boolean).join(', ') || 'Basic physics knowledge';

  // Year 3 specific context for template variable replacement
  const y3Context = {
    // Specialization & Decision
    specialization_clarity: `${analytics.indices.specialization_clarity_score.toFixed(0)}%`,
    specialization_clarity_band: analytics.indices.specialization_clarity_band,
    decision_clarity: `${analytics.indices.decision_confidence_score.toFixed(0)}%`,
    decision_confidence: `${analytics.indices.decision_confidence_score.toFixed(0)}%`,
    decision_clarity_band: analytics.indices.decision_confidence_band,
    physics_commitment: `${analytics.indices.career_commitment_score.toFixed(0)}%`,
    career_commitment_band: analytics.indices.career_commitment_band,

    // Competitive Exams
    competitive_readiness: `${analytics.indices.competitive_readiness_score.toFixed(0)}%`,
    competitive_readiness_band: analytics.indices.competitive_readiness_band,
    jam_readiness: `${analytics.jam_gate_readiness.jam_readiness_score.toFixed(0)}%`,
    gate_readiness: `${analytics.jam_gate_readiness.gate_readiness_score.toFixed(0)}%`,
    jam_confidence_tier: analytics.jam_gate_readiness.jam_confidence_tier,
    gate_confidence_tier: analytics.jam_gate_readiness.gate_confidence_tier,
    exam_preparation_status: analytics.jam_gate_readiness.overall_readiness,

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
    coding_proficiency: coding_skills,
    research_experience: analytics.application_portfolio.skill_gaps.includes('Research Experience') ? 'None' : 'Some',

    // Research vs Industry
    research_vs_industry_clarity: `${analytics.indices.research_vs_industry_clarity.toFixed(0)}%`,
    research_vs_industry_band: analytics.indices.research_vs_industry_band,
    research_interest: analytics.indices.research_vs_industry_band.includes('research') ? 'High' :
      analytics.indices.research_vs_industry_band.includes('industry') ? 'Low' : 'Medium',
    industry_interest: analytics.indices.research_vs_industry_band.includes('industry') ? 'High' :
      analytics.indices.research_vs_industry_band.includes('research') ? 'Low' : 'Medium',
    phd_interest: (analytics.signals.phd_interest_very_high || 0) > 0.5 ? 'Very High' :
      (analytics.signals.phd_interest_conditional || 0) > 0.3 ? 'Conditional' : 'Low',
    industry_job_interest: (analytics.signals.industry_interest_very_high || 0) > 0.5 ? 'High' :
      (analytics.signals.industry_interest_high || 0) > 0.3 ? 'Medium' : 'Low',

    // Path Readiness (approximate from signals)
    msc_readiness: (analytics.signals.research_interest_very_high || 0) > 0.5 ? '70%' :
      (analytics.signals.research_interest_high || 0) > 0.3 ? '50%' : '30%',
    phd_readiness: (analytics.signals.phd_interest_very_high || 0) > 0.5 ? '70%' :
      (analytics.signals.phd_interest_conditional || 0) > 0.3 ? '50%' : '30%',
    industry_readiness: (analytics.signals.industry_interest_very_high || 0) > 0.5 ? '70%' :
      (analytics.signals.industry_interest_high || 0) > 0.3 ? '50%' : '30%',
    teaching_readiness: teaching_interest === 'High' ? '70%' :
      teaching_interest === 'Moderate' ? '50%' : '30%',
    overall_transition_readiness: analytics.indices.competitive_readiness_band === 'ready' ? 'High' :
      analytics.indices.competitive_readiness_band === 'building' ? 'Medium' : 'Low',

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
    // Year 3 specific fields
    jam_prep_status,
    gate_prep_status,
    decision_clarity,
    income_urgency,
    teaching_interest,
    coding_skills,
    skills,
    y3Context,
  };
}


