/**
 * Transform B.Sc Chemistry Analytics to Path Generator Format
 * 
 * Converts analytics from the analytics API to the format expected by
 * bscChemistryPathGenerator (BScChemistryAnalytics interface)
 */

import type { BScChemistryAnalytics } from './bscChemistryPathGenerator';
import type { BScChemistryY1Analytics } from '@/lib/analytics/bsc-chemistry-y1-analytics';
import type { BScChemistryY2Analytics } from '@/lib/analytics/bsc-chemistry-y2-analytics';
import type { BScChemistryY3Analytics } from '@/lib/analytics/bsc-chemistry-y3-analytics';

/**
 * Transform Year 1 analytics to path generator format
 */
export function transformY1Analytics(
  analytics: BScChemistryY1Analytics,
  userId: string,
  age: number = 19 // Default age for Year 1 students
): BScChemistryAnalytics {
  // Extract scores from new structure
  const scores = {
    theoretical_chemistry_score: analytics.indices.theoretical_chemistry_score,
    quantitative_score: analytics.indices.quantitative_score,
    experimental_chemistry_score: analytics.indices.experimental_chemistry_score,
    foundation_readiness: analytics.indices.foundation_readiness,
    career_clarity: analytics.indices.career_clarity,
  };

  // Determine chemistry archetype
  const archetype = analytics.indices.chemistry_archetype || 'balanced';
  
  // Determine specialization archetype from career clusters
  const topCluster = analytics.career_clusters_preview?.[0];
  const specialization_archetype = topCluster?.cluster_id || 'general';

  // Research readiness from signals
  const research_readiness = analytics.signals.research_interest * 100;

  // Skills summary
  const skills: string[] = [];
  if (analytics.signals.lab_comfort > 0.5) skills.push('Lab Techniques');
  if (analytics.signals.stoichiometric_reasoning > 0.5) skills.push('Quantitative Analysis');
  if (analytics.signals.reaction_mechanism_understanding > 0.5) skills.push('Mechanism Understanding');
  if (analytics.signals.data_analysis_interest > 0.5) skills.push('Data Analysis');
  if (analytics.signals.quantitative_reasoning > 0.5) skills.push('Analytical Thinking');
  
  const skillsString = skills.length > 0 ? skills.join(', ') : 'Basic chemistry knowledge';

  return {
    user_id: userId,
    year: 1,
    indices: {
      theoretical_chemistry_score: scores.theoretical_chemistry_score,
      quantitative_score: scores.quantitative_score,
      experimental_chemistry_score: scores.experimental_chemistry_score,
      foundation_readiness: scores.foundation_readiness,
      career_clarity: scores.career_clarity,
      chemistry_archetype: archetype,
    },
    specialization_archetype,
    research_readiness,
    skills: skillsString,
  };
}

/**
 * Transform Year 2 analytics to path generator format
 */
export function transformY2Analytics(
  analytics: BScChemistryY2Analytics,
  userId: string,
  age: number = 20 // Default age for Year 2 students
): BScChemistryAnalytics {
  // Extract specialization scores (Year 2 has 4 dimensions: organic, inorganic, physical, analytical)
  const organicScore = analytics.indices.organic_score || 50;
  const inorganicScore = analytics.indices.inorganic_score || 50;
  const physicalScore = analytics.indices.physical_score || 50;
  const analyticalScore = analytics.indices.analytical_score || 50;
  
  // Map to triangle scores (approximate mapping)
  // Theoretical = Physical + Organic (mechanisms)
  const theoretical_chemistry_score = Math.round((physicalScore * 0.5 + organicScore * 0.5));
  // Quantitative = Physical + Analytical (calculations)
  const quantitative_score = Math.round((physicalScore * 0.5 + analyticalScore * 0.5));
  // Experimental = Analytical + Organic (lab work)
  const experimental_chemistry_score = Math.round((analyticalScore * 0.5 + organicScore * 0.3 + inorganicScore * 0.2));
  
  // Foundation readiness from advanced foundations
  const foundation_readiness = analytics.indices.advanced_foundations_score || 50;
  
  // Career clarity from specialization clarity
  const career_clarity = 50; // Default clarity since specialization_clarity not available in indices

  // Determine chemistry archetype from specialization archetype
  const archetypeMap: Record<string, string> = {
    'organic': 'experimental',
    'inorganic': 'experimental',
    'physical': 'theorist',
    'analytical': 'quantitative',
    'industrial': 'experimental',
    'balanced': 'balanced',
  };
  const archetype = archetypeMap[analytics.indices.specialization_archetype] || 'balanced';
  
  // Determine specialization from primary analytics
  const specialization_archetype = analytics.indices.specialization_archetype || 'general';

  // Research readiness from indices
  const research_readiness = analytics.indices.research_readiness || 50;

  // Skills summary from signals
  const skills: string[] = [];
  if (analytics.signals.synthesis_planning > 0.5) skills.push('Synthesis Planning');
  if (analytics.signals.spectroscopic_interpretation > 0.5) skills.push('Spectroscopy');
  if (analytics.signals.analytical_thinking_chemistry > 0.5) skills.push('Analytical Methods');
  if (analytics.signals.industrial_application_awareness > 0.5) skills.push('Industrial Applications');
  if (analytics.signals.coding_proficiency > 0.5) skills.push('Computational Chemistry');
  if (analytics.signals.scientific_writing_affinity > 0.5) skills.push('Scientific Writing');
  
  const skillsString = skills.length > 0 ? skills.join(', ') : 'Intermediate chemistry knowledge';

  return {
    user_id: userId,
    year: 2,
    indices: {
      theoretical_chemistry_score,
      quantitative_score,
      experimental_chemistry_score,
      foundation_readiness,
      career_clarity,
      chemistry_archetype: archetype,
      // Year 2 specific fields
      organic_score: organicScore,
      inorganic_score: inorganicScore,
      physical_score: physicalScore,
      analytical_score: analyticalScore,
      specialization_archetype,
      advanced_foundations_score: foundation_readiness,
      research_readiness,
      competitive_percentile_estimate: analytics.indices.competitive_percentile_estimate || 50,
      competitive_tier: analytics.indices.competitive_tier || 'top-40',
      trajectory_health: analytics.indices.trajectory_health || 50,
      trajectory_status: analytics.indices.trajectory_status || 'on-track',
      pivot_feasibility: analytics.indices.pivot_feasibility || 50,
      msc_score: analytics.indices.msc_score || 50,
      mtech_score: analytics.indices.mtech_score || 50,
      job_score: analytics.indices.job_score || 50,
      recommended_path: analytics.indices.recommended_path || 'undecided',
    },
    specialization_archetype,
    research_readiness,
    skills: skillsString,
    // Year 2 signals
    signals: {
      organic_chemistry_affinity: analytics.signals.organic_chemistry_affinity || 0,
      inorganic_chemistry_affinity: analytics.signals.inorganic_chemistry_affinity || 0,
      physical_chemistry_affinity: analytics.signals.physical_chemistry_affinity || 0,
      analytical_chemistry_affinity: analytics.signals.analytical_chemistry_affinity || 0,
      chemistry_commitment: analytics.signals.chemistry_commitment || 0,
      financial_pressure: analytics.signals.financial_pressure || 0,
      exam_preparation_intensity: analytics.signals.exam_preparation_intensity || 0,
      competitive_readiness: analytics.signals.competitive_readiness || 0,
    },
  };
}

/**
 * Transform Year 3 analytics to path generator format
 */
export function transformY3Analytics(
  analytics: BScChemistryY3Analytics,
  userId: string,
  age: number = 21 // Default age for Year 3 students
): BScChemistryAnalytics {
  // Extract specialization scores from Year 3
  const organicScore = (analytics.signals.organic_specialization_interest || 0) * 100;
  const inorganicScore = (analytics.signals.inorganic_specialization_interest || 0) * 100;
  const physicalScore = (analytics.signals.physical_specialization_interest || 0) * 100;
  const analyticalScore = (analytics.signals.analytical_specialization_interest || 0) * 100;
  
  // Map to triangle scores (approximate mapping)
  const theoretical_chemistry_score = Math.round((physicalScore * 0.5 + organicScore * 0.3));
  const quantitative_score = Math.round((physicalScore * 0.5 + analyticalScore * 0.5));
  const experimental_chemistry_score = Math.round((analyticalScore * 0.5 + organicScore * 0.3 + inorganicScore * 0.2));
  
  // Foundation readiness from application readiness
  const foundation_readiness = analytics.indices.application_readiness_score || 50;
  
  // Career clarity from decision confidence
  const career_clarity = analytics.indices.decision_confidence_score || 50;

  // Determine specialization archetype from dominant specialization
  const specializationScores = {
    organic: organicScore,
    inorganic: inorganicScore,
    physical: physicalScore,
    analytical: analyticalScore,
  };
  const maxScore = Math.max(...Object.values(specializationScores));
  const specialization_archetype = Object.entries(specializationScores).find(([_, score]) => score === maxScore)?.[0] || 'general';

  // Determine chemistry archetype
  const archetypeMap: Record<string, string> = {
    'organic': 'experimental',
    'inorganic': 'experimental',
    'physical': 'theorist',
    'analytical': 'quantitative',
    'industrial': 'experimental',
    'balanced': 'balanced',
  };
  const archetype = archetypeMap[specialization_archetype] || 'balanced';

  // Research readiness from research interest
  const research_readiness = analytics.indices.research_vs_industry_clarity || 50;

  // Skills summary from signals
  const skills: string[] = [];
  if ((analytics.signals.skill_coding || 0) > 0.5) skills.push('Coding');
  if ((analytics.signals.skill_data_analysis || 0) > 0.5) skills.push('Data Analysis');
  if ((analytics.signals.skill_scientific_writing || 0) > 0.5) skills.push('Scientific Writing');
  if ((analytics.signals.skill_lab_techniques || 0) > 0.5) skills.push('Advanced Lab Techniques');
  if ((analytics.signals.research_experience_yes || 0) > 0.5) skills.push('Research Experience');
  if ((analytics.signals.internship_experience_yes || 0) > 0.5) skills.push('Industry Experience');
  
  const skillsString = skills.length > 0 ? skills.join(', ') : 'Advanced chemistry knowledge';

  // Year 3 specific context for template variable replacement
  const y3Context = {
    // Specialization & Decision
    specialization_clarity: `${analytics.indices.specialization_clarity_score.toFixed(0)}%`,
    specialization_clarity_band: analytics.indices.specialization_clarity_band,
    decision_clarity: `${analytics.indices.decision_confidence_score.toFixed(0)}%`,
    decision_confidence: `${analytics.indices.decision_confidence_score.toFixed(0)}%`,
    decision_clarity_band: analytics.indices.decision_confidence_band,
    chemistry_commitment: `${analytics.indices.career_commitment_score.toFixed(0)}%`,
    career_commitment_band: analytics.indices.career_commitment_band,

    // Competitive Exams
    competitive_readiness: `${analytics.indices.competitive_readiness_score.toFixed(0)}%`,
    competitive_readiness_band: analytics.indices.competitive_readiness_band,
    gate_readiness: `${analytics.indices.gate_csir_readiness.gate_readiness_score.toFixed(0)}%`,
    csir_readiness: `${analytics.indices.gate_csir_readiness.csir_readiness_score.toFixed(0)}%`,
    gate_confidence_tier: analytics.indices.gate_csir_readiness.gate_confidence_tier,
    csir_confidence_tier: analytics.indices.gate_csir_readiness.csir_confidence_tier,
    exam_preparation_status: analytics.indices.gate_csir_readiness.overall_readiness,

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
    github_presence: analytics.application_portfolio.skill_gaps.includes('Coding/Programming') ? 'No' : 'Yes',
    coding_proficiency: analytics.application_portfolio.skill_gaps.includes('Coding/Programming') ? 'Low' : 'Medium',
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
    teaching_readiness: (analytics.signals.vision_teaching || 0) > 0.5 ? '70%' :
      (analytics.signals.vision_teaching || 0) > 0.3 ? '50%' : '30%',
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
    user_id: userId,
    year: 3,
    indices: {
      theoretical_chemistry_score,
      quantitative_score,
      experimental_chemistry_score,
      foundation_readiness,
      career_clarity,
      chemistry_archetype: archetype,
      // Year 3 specific fields
      organic_score: organicScore,
      inorganic_score: inorganicScore,
      physical_score: physicalScore,
      analytical_score: analyticalScore,
      specialization_archetype,
      advanced_foundations_score: foundation_readiness,
      research_readiness,
      competitive_tier: analytics.indices.gate_csir_readiness?.gate_confidence_tier || 'medium',
      msc_score: (analytics.signals.research_interest_very_high || 0) > 0.5 ? 70 : 50,
      mtech_score: (analytics.signals.industry_interest_very_high || 0) > 0.5 ? 70 : 50,
      job_score: (analytics.signals.income_urgency_very_high || 0) > 0.5 ? 70 : 50,
      recommended_path: analytics.recommended_paths?.[0]?.path_id || 'undecided',
    },
    specialization_archetype,
    research_readiness,
    skills: skillsString,
    // Year 3 signals - pass all signals for path generation
    signals: analytics.signals as any,
    y3Context,
  };
}



