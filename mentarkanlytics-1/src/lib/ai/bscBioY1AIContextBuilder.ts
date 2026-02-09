/**
 * B.Sc Biotechnology Year 1 AI Context Builder
 * 
 * Builds rich, structured context for AI prompts from B.Sc Biotechnology analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { BScBioY1Analytics, BScBioY1Signals } from '../analytics/bsc-bio-y1-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScBioY1AIContext {
  foundation_profile: {
    lab_readiness_band: 'strong' | 'building' | 'needs_work';
    biological_thinking_band: 'advanced' | 'developing' | 'foundational';
    learning_resilience_band: 'high' | 'moderate' | 'low';
    confidence_stability_band: 'high' | 'moderate' | 'low';
    foundation_strength_band: 'strong' | 'building' | 'needs_work';
  };
  learning_patterns: {
    learning_orientation: 'visual' | 'conceptual' | 'example_based' | 'memorization';
    biological_archetype: 'researcher' | 'practitioner' | 'educator' | 'balanced';
    theory_lab_connection: 'strong' | 'developing' | 'weak';
    terminology_processing: 'strong' | 'moderate' | 'weak';
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    resource_access: 'high' | 'moderate' | 'low';
    family_influence: 'low' | 'moderate' | 'high';
    opportunity_accessibility: 'high' | 'moderate' | 'low';
  };
  career_alignment: {
    top_clusters: Array<{ cluster_id: string; fit_score: number }>;
    cluster_diversity: 'focused' | 'moderate' | 'scattered';
    research_vs_industry_clarity: 'clear' | 'mixed' | 'unclear';
  };
  year_context: {
    year: 1;
    emphasis: 'Foundation & Lab Readiness Analytics';
    key_question: 'Are healthy foundations forming for biotechnology studies?';
  };
  confidence_score: number; // Meta-signal: reliability of diagnosis
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function getBand(value: number): 'low' | 'moderate' | 'high' {
  if (value < 0.33) return 'low';
  if (value < 0.67) return 'moderate';
  return 'high';
}

function getFinancialBand(financialPressure: number): 'low' | 'moderate' | 'high' {
  if (financialPressure < 0.33) return 'low';
  if (financialPressure < 0.67) return 'moderate';
  return 'high';
}

function getResourceAccess(resourceAccess: number, opportunityAccessibility: number): 'high' | 'moderate' | 'low' {
  const combined = (resourceAccess + opportunityAccessibility) / 2;
  if (combined > 0.67) return 'high';
  if (combined > 0.33) return 'moderate';
  return 'low';
}

function getFamilyInfluence(familySupport: number, familyResponsibilityInterference: number): 'low' | 'moderate' | 'high' {
  const influence = (1 - familySupport) + familyResponsibilityInterference;
  if (influence < 0.33) return 'low';
  if (influence < 0.67) return 'moderate';
  return 'high';
}

function getTheoryLabConnection(theoryLabConnection: number): 'strong' | 'developing' | 'weak' {
  if (theoryLabConnection > 0.67) return 'strong';
  if (theoryLabConnection > 0.33) return 'developing';
  return 'weak';
}

function getTerminologyProcessing(terminologyProcessing: number): 'strong' | 'moderate' | 'weak' {
  if (terminologyProcessing > 0.67) return 'strong';
  if (terminologyProcessing > 0.33) return 'moderate';
  return 'weak';
}

function getClusterDiversity(clusters: Array<{ fit_score: number }>): 'focused' | 'moderate' | 'scattered' {
  if (clusters.length === 0) return 'scattered';
  
  const topScore = clusters[0]?.fit_score || 0;
  const secondScore = clusters[1]?.fit_score || 0;
  const scoreDiff = topScore - secondScore;
  
  if (scoreDiff > 30) return 'focused';
  if (scoreDiff > 15) return 'moderate';
  return 'scattered';
}

function getResearchVsIndustryClarity(
  researchInterest: number,
  industryInterest: number,
  researchVsIndustryClarity: number
): 'clear' | 'mixed' | 'unclear' {
  const interestDiff = Math.abs(researchInterest - industryInterest);
  const clarityScore = researchVsIndustryClarity;
  
  if (clarityScore > 0.67 && interestDiff > 0.3) return 'clear';
  if (clarityScore > 0.33 || interestDiff > 0.15) return 'mixed';
  return 'unclear';
}

// =====================================================
// MAIN CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from B.Sc Biotechnology Year 1 analytics
 */
export function buildBScBioY1AIContext(
  analytics: BScBioY1Analytics,
  signals: BScBioY1Signals
): BScBioY1AIContext {
  const { indices, career_clusters_preview, confidence_score } = analytics;

  // Foundation Profile
  const foundation_profile = {
    lab_readiness_band: indices.lab_readiness_band,
    biological_thinking_band: indices.biological_thinking_band,
    learning_resilience_band: indices.resilience_band,
    confidence_stability_band: getBand(indices.confidence_stability_score / 100),
    foundation_strength_band: indices.foundation_readiness_band,
  };

  // Learning Patterns
  const learning_patterns = {
    learning_orientation: indices.dominant_learning_style,
    biological_archetype: indices.biological_archetype,
    theory_lab_connection: getTheoryLabConnection(signals.theory_lab_connection),
    terminology_processing: getTerminologyProcessing(signals.terminology_processing),
  };

  // Constraint Profile
  const constraint_profile = {
    financial_band: indices.financial_pressure_band,
    resource_access: getResourceAccess(signals.resource_access, signals.opportunity_accessibility),
    family_influence: getFamilyInfluence(signals.family_support, signals.family_responsibility_interference),
    opportunity_accessibility: getBand(signals.opportunity_accessibility),
  };

  // Career Alignment
  const career_alignment = {
    top_clusters: career_clusters_preview.map(c => ({
      cluster_id: c.cluster_id,
      fit_score: c.fit_score,
    })),
    cluster_diversity: getClusterDiversity(career_clusters_preview),
    research_vs_industry_clarity: getResearchVsIndustryClarity(
      signals.research_interest,
      signals.industry_interest,
      signals.research_vs_industry_clarity
    ),
  };

  // Year Context
  const year_context = {
    year: 1 as const,
    emphasis: 'Foundation & Lab Readiness Analytics' as const,
    key_question: 'Are healthy foundations forming for biotechnology studies?' as const,
  };

  return {
    foundation_profile,
    learning_patterns,
    constraint_profile,
    career_alignment,
    year_context,
    confidence_score: confidence_score / 100, // Normalize to 0-1
  };
}



