/**
 * B.Sc Computer Science Year 1 AI Context Builder
 * 
 * Builds rich, structured context for AI prompts from B.Sc CS analytics.
 * Converts raw signals and analytics into meaningful, contextual information.
 */

import { BScCsY1Analytics, BScCsY1Signals } from '../analytics/bsc-cs-y1-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface BScCsY1AIContext {
  foundation_profile: {
    computational_foundation_band: 'strong' | 'building' | 'needs_work';
    debugging_resilience_band: 'high' | 'moderate' | 'low';
    learning_adaptation_band: 'advanced' | 'developing' | 'foundational';
    confidence_band: 'high' | 'moderate' | 'low';
    foundation_readiness_band: 'strong' | 'building' | 'needs_work';
  };
  learning_patterns: {
    learning_style: 'conceptual' | 'experimental' | 'example_based' | 'practice_driven';
    cs_archetype: 'problem_solver' | 'builder' | 'researcher' | 'balanced';
    debugging_approach: 'systematic' | 'mixed' | 'trial_error';
    abstraction_handling: 'strong' | 'developing' | 'weak';
  };
  constraint_profile: {
    financial_band: 'low' | 'moderate' | 'high';
    resource_access: 'high' | 'moderate' | 'low';
    family_support: 'strong' | 'moderate' | 'limited';
    opportunity_accessibility: 'high' | 'moderate' | 'low';
  };
  career_alignment: {
    top_clusters: Array<{ cluster_id: string; fit_score: number }>;
    cluster_diversity: 'focused' | 'moderate' | 'scattered';
    research_vs_industry_clarity: 'clear' | 'mixed' | 'unclear';
    higher_studies_interest: 'strong' | 'moderate' | 'low';
  };
  year_context: {
    year: 1;
    emphasis: 'Computational Foundation & Programming Readiness Analytics';
    key_question: 'Are healthy foundations forming for computer science studies?';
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

function getResourceAccess(resourceAccess: number, opportunityAccessibility: number): 'high' | 'moderate' | 'low' {
  const combined = (resourceAccess + opportunityAccessibility) / 2;
  if (combined > 0.67) return 'high';
  if (combined > 0.33) return 'moderate';
  return 'low';
}

function getFamilySupport(familySupport: number): 'strong' | 'moderate' | 'limited' {
  if (familySupport > 0.67) return 'strong';
  if (familySupport > 0.33) return 'moderate';
  return 'limited';
}

function getDebuggingApproach(
  systematicDebugging: number,
  trialErrorPreference: number,
  debuggingResilience: number
): 'systematic' | 'mixed' | 'trial_error' {
  if (systematicDebugging > 0.67 && trialErrorPreference < 0.33) return 'systematic';
  if (trialErrorPreference > 0.67 && systematicDebugging < 0.33) return 'trial_error';
  return 'mixed';
}

function getAbstractionHandling(abstractionDecomposition: number, systemsThinking: number): 'strong' | 'developing' | 'weak' {
  const combined = (abstractionDecomposition + systemsThinking) / 2;
  if (combined > 0.67) return 'strong';
  if (combined > 0.33) return 'developing';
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

function getHigherStudiesInterest(higherStudiesInterest: number): 'strong' | 'moderate' | 'low' {
  if (higherStudiesInterest > 0.67) return 'strong';
  if (higherStudiesInterest > 0.33) return 'moderate';
  return 'low';
}

// =====================================================
// MAIN CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from B.Sc Computer Science Year 1 analytics
 */
export function buildBScCsY1AIContext(
  analytics: BScCsY1Analytics,
  signals: BScCsY1Signals
): BScCsY1AIContext {
  const { indices, career_clusters_preview, confidence_score, foundation_readiness } = analytics;

  // Foundation Profile
  const foundation_profile = {
    computational_foundation_band: indices.computational_foundation_band,
    debugging_resilience_band: indices.debugging_resilience_band,
    learning_adaptation_band: indices.learning_adaptation_band,
    confidence_band: indices.confidence_band,
    foundation_readiness_band: foundation_readiness.band as 'strong' | 'building' | 'needs_work',
  };

  // Learning Patterns
  const learning_patterns = {
    learning_style: indices.dominant_learning_style,
    cs_archetype: indices.cs_archetype,
    debugging_approach: getDebuggingApproach(
      signals.systematic_debugging,
      signals.trial_error_preference,
      signals.debugging_resilience
    ),
    abstraction_handling: getAbstractionHandling(
      signals.abstraction_decomposition,
      signals.systems_thinking_entry
    ),
  };

  // Constraint Profile
  const constraint_profile = {
    financial_band: indices.financial_pressure_band,
    resource_access: getResourceAccess(signals.resource_access, signals.opportunity_accessibility),
    family_support: getFamilySupport(signals.family_support),
    opportunity_accessibility: getBand(signals.opportunity_accessibility),
  };

  // Career Alignment
  const career_alignment = {
    top_clusters: career_clusters_preview.map((c) => ({
      cluster_id: c.cluster_id,
      fit_score: c.fit_score,
    })),
    cluster_diversity: getClusterDiversity(career_clusters_preview),
    research_vs_industry_clarity: getResearchVsIndustryClarity(
      signals.research_interest,
      signals.industry_interest,
      signals.research_vs_industry_clarity
    ),
    higher_studies_interest: getHigherStudiesInterest(signals.higher_studies_interest),
  };

  // Year Context
  const year_context = {
    year: 1 as const,
    emphasis: 'Computational Foundation & Programming Readiness Analytics' as const,
    key_question: 'Are healthy foundations forming for computer science studies?' as const,
  };

  return {
    foundation_profile,
    learning_patterns,
    constraint_profile,
    career_alignment,
    year_context,
    confidence_score,
  };
}







