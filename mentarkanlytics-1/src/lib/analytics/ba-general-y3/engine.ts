/**
 * MENTARK — BA GENERAL YEAR 3 (ENGINE)
 * 
 * Core analytics engine for BA Y3 students.
 * Computes domain scores, insight cards, and readiness indicators.
 */

import {
  BAY3Responses,
  BADomainId,
  BADomainScore,
  BASignalId,
  BAY3InsightCard,
  BAY3InterestSnapshot,
  BAY3ReadinessIndicators,
  BAY3ParentSummary,
  BAY3Analytics,
} from './types';
import { baY3Questions } from './questions';
import { SIGNAL_TO_DOMAIN, SIGNAL_WEIGHTS, scoreToBand, DOMAIN_LABELS } from './signals';
import { computeCategories } from './categories';

// =====================================================
// SIGNAL CALCULATION
// =====================================================

export function calculateSignals(
  responses: BAY3Responses
): Record<BASignalId, number> {
  const signals: Partial<Record<BASignalId, number>> = {};
  
  // Process each response
  for (const question of baY3Questions) {
    const response = responses[question.id];
    if (!response) continue;
    
    // Handle multi-select
    const selectedOptions = Array.isArray(response) ? response : [response];
    
    for (const optionId of selectedOptions) {
      const option = question.options.find(o => o.id === optionId);
      if (!option) continue;
      
      // Add signal impacts
      for (const [signalId, impact] of Object.entries(option.signalImpacts)) {
        const sig = signalId as BASignalId;
        signals[sig] = (signals[sig] || 0) + impact;
      }
    }
  }
  
  return signals as Record<BASignalId, number>;
}

// =====================================================
// DOMAIN SCORING
// =====================================================

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function calculateDomainScores(
  signals: Record<BASignalId, number>
): Record<BADomainId, BADomainScore> {
  const domainRawScores: Record<BADomainId, number> = {
    thinking_expression: 0,
    structure_discipline: 0,
    uncertainty_risk: 0,
    social_orientation: 0,
    self_direction: 0,
    interest_affinity: 0,
    stability_exploration: 0,
  };
  
  const domainSignals: Record<BADomainId, Partial<Record<BASignalId, number>>> = {
    thinking_expression: {},
    structure_discipline: {},
    uncertainty_risk: {},
    social_orientation: {},
    self_direction: {},
    interest_affinity: {},
    stability_exploration: {},
  };
  
  // Aggregate signals into domains
  for (const [signalId, value] of Object.entries(signals)) {
    const sig = signalId as BASignalId;
    const domain = SIGNAL_TO_DOMAIN[sig];
    if (!domain) continue;
    
    const weight = SIGNAL_WEIGHTS[sig] || 0;
    domainRawScores[domain] += value * weight;
    domainSignals[domain][sig] = value;
  }
  
  // Normalize to 0-100 scale (base 50, range -50 to +50)
  const BASE_SCORE = 50;
  const MAX_DEVIATION = 50;
  
  const result: Record<BADomainId, BADomainScore> = {} as Record<BADomainId, BADomainScore>;
  
  for (const domain of Object.keys(domainRawScores) as BADomainId[]) {
    // Normalize: clamp raw score, then scale
    const normalizedScore = clamp(
      BASE_SCORE + (domainRawScores[domain] * 2), // Scale factor
      0,
      100
    );
    
    result[domain] = {
      domainId: domain,
      score: Math.round(normalizedScore),
      band: scoreToBand(normalizedScore),
      signals: domainSignals[domain],
    };
  }
  
  return result;
}

// =====================================================
// INSIGHT CARD GENERATION
// =====================================================

function generateInsightCards(
  domainScores: Record<BADomainId, BADomainScore>,
  signals: Record<BASignalId, number>
): BAY3InsightCard[] {
  const cards: BAY3InsightCard[] = [];
  
  // Card 1: Thinking & Expression Style
  const thinkingScore = domainScores.thinking_expression;
  let thinkingInsight = '';
  let thinkingDescriptor = '';
  
  if ((signals.writing_expression || 0) > (signals.verbal_expression || 0)) {
    thinkingInsight = 'You think best when ideas are connected to context, writing, or discussion rather than pure memorization.';
    thinkingDescriptor = 'Expression-oriented';
  } else if ((signals.verbal_expression || 0) > 0) {
    thinkingInsight = 'You process ideas effectively through dialogue and verbal explanation.';
    thinkingDescriptor = 'Dialogue-driven';
  } else if ((signals.interpretive_thinking || 0) > 0) {
    thinkingInsight = 'You engage deeply with ideas through interpretation and contextual understanding.';
    thinkingDescriptor = 'Context-driven';
  } else {
    thinkingInsight = 'You prefer practical, applied thinking over abstract exploration.';
    thinkingDescriptor = 'Applied thinker';
  }
  
  cards.push({
    title: 'Your Thinking & Expression Style',
    insight: thinkingInsight,
    descriptor: thinkingDescriptor,
  });
  
  // Card 2: Comfort with Structure
  const structureScore = domainScores.structure_discipline;
  let structureInsight = '';
  let structureDescriptor = '';
  
  if (structureScore.band === 'strong' || structureScore.band === 'stable') {
    structureInsight = 'You perform better when timelines and expectations are clearly defined.';
    structureDescriptor = 'Structure-seeking';
  } else if ((signals.self_structure || 0) > (signals.external_structure || 0)) {
    structureInsight = 'You work well when you can set your own structure and pace.';
    structureDescriptor = 'Self-structured';
  } else if ((signals.guided_execution || 0) > 0) {
    structureInsight = 'You benefit from guidance and external accountability to stay on track.';
    structureDescriptor = 'Needs external milestones';
  } else {
    structureInsight = 'You prefer flexibility over rigid structure, which affects how you approach long-term goals.';
    structureDescriptor = 'Flexibility-oriented';
  }
  
  cards.push({
    title: 'Your Comfort with Structure',
    insight: structureInsight,
    descriptor: structureDescriptor,
  });
  
  // Card 3: Relationship with Uncertainty
  const uncertaintyScore = domainScores.uncertainty_risk;
  let uncertaintyInsight = '';
  let uncertaintyDescriptor = '';
  
  if ((signals.uncertainty_comfort || 0) > 0 || (signals.risk_openness || 0) > 0) {
    uncertaintyInsight = 'Uncertainty feels manageable, and you can consider paths with unclear outcomes.';
    uncertaintyDescriptor = 'Cautious but capable';
  } else if ((signals.uncertainty_anxiety || 0) > 0 || (signals.high_uncertainty_stress || 0) > 0) {
    uncertaintyInsight = 'Uncertainty feels uncomfortable, and you prefer paths with clearer outcomes.';
    uncertaintyDescriptor = 'Stability-aware';
  } else {
    uncertaintyInsight = 'Uncertainty feels uncomfortable, but you don\'t avoid it entirely.';
    uncertaintyDescriptor = 'Decision-sensitive';
  }
  
  cards.push({
    title: 'Your Relationship with Uncertainty',
    insight: uncertaintyInsight,
    descriptor: uncertaintyDescriptor,
  });
  
  // Card 4: Work Environment Fit
  const socialScore = domainScores.social_orientation;
  let socialInsight = '';
  let socialDescriptor = '';
  
  if ((signals.people_orientation || 0) > 0 || (signals.field_comfort || 0) > 0) {
    socialInsight = 'You engage more deeply when work connects to people, issues, or real-world contexts.';
    socialDescriptor = 'Socially oriented';
  } else if ((signals.mission_alignment || 0) > 0) {
    socialInsight = 'You connect with work that has clear purpose and social relevance.';
    socialDescriptor = 'Meaning-driven';
  } else if ((signals.solo_orientation || 0) > 0 || (signals.desk_preference || 0) > 0) {
    socialInsight = 'You work effectively in focused, independent settings with minimal interaction.';
    socialDescriptor = 'Independent worker';
  } else {
    socialInsight = 'You adapt to different work environments based on the task at hand.';
    socialDescriptor = 'Context-sensitive';
  }
  
  cards.push({
    title: 'Your Work Environment Fit',
    insight: socialInsight,
    descriptor: socialDescriptor,
  });
  
  // Card 5: Initiative & Self-Direction Pattern
  const initiativeScore = domainScores.self_direction;
  let initiativeInsight = '';
  let initiativeDescriptor = '';
  
  if ((signals.self_starter || 0) > 0 && initiativeScore.band !== 'fragile') {
    initiativeInsight = 'You take initiative when purpose is clear, and can drive progress independently.';
    initiativeDescriptor = 'Purpose-led';
  } else if ((signals.purpose_driven_action || 0) > 0) {
    initiativeInsight = 'You take initiative when purpose is clear, but hesitate in unstructured situations.';
    initiativeDescriptor = 'Needs clarity to act';
  } else if ((signals.deadline_driven_action || 0) > 0) {
    initiativeInsight = 'You work best with external deadlines and clear expectations.';
    initiativeDescriptor = 'Deadline-responsive';
  } else {
    initiativeInsight = 'You may need more direction and support to take consistent action.';
    initiativeDescriptor = 'Capable with direction';
  }
  
  cards.push({
    title: 'Your Initiative & Self-Direction Pattern',
    insight: initiativeInsight,
    descriptor: initiativeDescriptor,
  });
  
  return cards;
}

// =====================================================
// INTEREST SNAPSHOT GENERATION
// =====================================================

function generateInterestSnapshot(
  signals: Record<BASignalId, number>
): BAY3InterestSnapshot {
  // Academic Curiosity
  let academicCuriosity = '';
  if ((signals.social_science_affinity || 0) > 0) {
    academicCuriosity = 'You engage more deeply with subjects that involve society and governance.';
  } else if ((signals.language_affinity || 0) > 0) {
    academicCuriosity = 'You engage more deeply with subjects that involve language and literature.';
  } else if ((signals.theoretical_affinity || 0) > 0) {
    academicCuriosity = 'You engage more deeply with subjects that involve interpretation and context.';
  } else {
    academicCuriosity = 'Your academic interests are broad and not strongly focused in one area.';
  }
  
  // Expression Style
  let expressionStyle = '';
  if ((signals.writing_expression || 0) > 0) {
    expressionStyle = 'Writing and structured explanation feel more natural than spontaneous creativity.';
  } else if ((signals.verbal_expression || 0) > 0) {
    expressionStyle = 'Speaking and discussion feel more natural than written expression.';
  } else if ((signals.structured_explanation || 0) > 0) {
    expressionStyle = 'Teaching and explaining to others feels natural to you.';
  } else {
    expressionStyle = 'You prefer internal processing over external expression.';
  }
  
  // Engagement Pattern
  let engagementPattern = '';
  if ((signals.purpose_driven_action || 0) > 0) {
    engagementPattern = 'You engage consistently when there\'s a clear purpose, less so when direction is vague.';
  } else if ((signals.creative_consistency || 0) > 0) {
    engagementPattern = 'You engage consistently with creative and exploratory activities.';
  } else if ((signals.deadline_driven_action || 0) > 0) {
    engagementPattern = 'You engage more consistently when there are external deadlines.';
  } else {
    engagementPattern = 'Your engagement varies based on interest and context.';
  }
  
  // Motivation Driver
  let motivationDriver = '';
  if ((signals.meaning_priority || 0) > 0) {
    motivationDriver = 'Meaning and long-term stability motivate you more than quick rewards.';
  } else if ((signals.security_priority || 0) > 0) {
    motivationDriver = 'Stability and security are primary motivators for you.';
  } else if ((signals.growth_priority || 0) > 0) {
    motivationDriver = 'Growth and skill development motivate you most.';
  } else if ((signals.enjoyment_priority || 0) > 0) {
    motivationDriver = 'Enjoyment and personal satisfaction drive your engagement.';
  } else {
    motivationDriver = 'Your motivation comes from a mix of factors depending on context.';
  }
  
  return {
    academic_curiosity: academicCuriosity,
    expression_style: expressionStyle,
    engagement_pattern: engagementPattern,
    motivation_driver: motivationDriver,
  };
}

// =====================================================
// READINESS INDICATORS
// =====================================================

function generateReadinessIndicators(
  domainScores: Record<BADomainId, BADomainScore>,
  signals: Record<BASignalId, number>
): BAY3ReadinessIndicators {
  // Decision Readiness
  const decisionScore = (signals.decision_readiness || 0) + 
    (signals.structure_readiness || 0) + 
    (signals.clarity_priority || 0);
  let decisionReadiness: 'Low' | 'Moderate' | 'High' = 'Moderate';
  if (decisionScore >= 6) decisionReadiness = 'High';
  else if (decisionScore <= 2) decisionReadiness = 'Low';
  
  // Structure Need
  const structureNeed = (signals.external_structure || 0) + 
    (signals.guided_execution || 0) + 
    (signals.accountability_dependence || 0);
  let structureNeedLevel: 'Low' | 'Moderate' | 'High' = 'Moderate';
  if (structureNeed >= 5) structureNeedLevel = 'High';
  else if (structureNeed <= 1) structureNeedLevel = 'Low';
  
  // Risk Appetite
  const riskScore = (signals.risk_openness || 0) + 
    (signals.calculated_risk || 0) - 
    (signals.risk_aversion || 0) - 
    (signals.risk_rejection || 0);
  let riskAppetite: 'Low' | 'Moderate' | 'High' = 'Moderate';
  if (riskScore >= 4) riskAppetite = 'High';
  else if (riskScore <= -2) riskAppetite = 'Low';
  
  // Stability Preference
  const stabilityScore = (signals.stability_preference || 0) + 
    (signals.security_priority || 0) + 
    (signals.stability_acceptance || 0);
  const stabilityPreference: 'Present' | 'Absent' = stabilityScore >= 3 ? 'Present' : 'Absent';
  
  return {
    decision_readiness: decisionReadiness,
    structure_need: structureNeedLevel,
    risk_appetite: riskAppetite,
    stability_preference: stabilityPreference,
  };
}

// =====================================================
// PARENT SUMMARY GENERATION
// =====================================================

function generateParentSummary(
  signals: Record<BASignalId, number>,
  readinessIndicators: BAY3ReadinessIndicators,
  categories: ReturnType<typeof computeCategories>
): BAY3ParentSummary {
  const bullets: string[] = [];
  
  // Based on key signals
  if ((signals.stability_preference || 0) > 0 || (signals.security_priority || 0) > 0) {
    bullets.push('Your child is prioritizing early stability and reduced uncertainty.');
  }
  
  if ((signals.clarity_priority || 0) > 0) {
    bullets.push('Your child is seeking paths that allow adjustment without loss of time.');
  }
  
  if ((signals.external_pressure || 0) > 0 || (signals.high_external_pressure || 0) > 0) {
    bullets.push('Your child values structured, socially accepted progression.');
  }
  
  if ((signals.meaning_priority || 0) > 0) {
    bullets.push('Your child is motivated by meaningful work over quick financial returns.');
  }
  
  if (bullets.length === 0) {
    bullets.push('Your child is exploring multiple directions and gathering clarity.');
  }
  
  // Recommended paths
  const recommendedPaths = categories
    .filter(c => c.alignment !== 'exploratory')
    .slice(0, 3)
    .map(c => c.label);
  
  // Key concerns
  const concerns: string[] = [];
  if ((signals.uncertainty_anxiety || 0) > 0) {
    concerns.push('May benefit from structured next steps to reduce anxiety');
  }
  if ((signals.comparison_concern || 0) > 0) {
    concerns.push('Peer comparison may be affecting decision confidence');
  }
  if ((signals.financial_pressure_high || 0) > 0) {
    concerns.push('Financial considerations are important in path selection');
  }
  
  return {
    summary_bullets: bullets,
    recommended_paths: recommendedPaths,
    key_concerns: concerns,
  };
}

// =====================================================
// ENHANCEMENT DATA GENERATION
// =====================================================

function generateComparisonContext(
  signals: Record<BASignalId, number>
): { common_paths: Array<{ path: string; percentage: string }>; user_group: string } | undefined {
  // Based on signals, determine user group
  let userGroup = 'balanced explorers';
  
  if ((signals.stability_preference || 0) > 2) {
    userGroup = 'structured path seekers';
  } else if ((signals.exploration_preference || 0) > 2) {
    userGroup = 'exploratory learners';
  }
  
  return {
    common_paths: [
      { path: 'Structured transitions (exams, PG)', percentage: '40-50%' },
      { path: 'Professional pivots (content, NGO)', percentage: '30-35%' },
      { path: 'Academic depth (research, policy)', percentage: '15-20%' },
    ],
    user_group: userGroup,
  };
}

function generateTimeSensitivity(
  signals: Record<BASignalId, number>
): { level: 'low' | 'moderate' | 'high'; indicator: string } {
  const timePressure = (signals.time_sensitivity_high || 0) + 
    (signals.decision_urgency || 0) + 
    (signals.settlement_pressure_high || 0);
  
  if (timePressure >= 5) {
    return { level: 'high', indicator: '●●●' };
  } else if (timePressure >= 2) {
    return { level: 'moderate', indicator: '●●○' };
  }
  return { level: 'low', indicator: '●○○' };
}

function generateDecisionReadinessVsUrgency(
  signals: Record<BASignalId, number>,
  readinessIndicators: BAY3ReadinessIndicators
): { readiness: 'Low' | 'Moderate' | 'High'; urgency: 'Low' | 'Moderate' | 'High'; interpretation: string } {
  const urgencyScore = (signals.time_sensitivity_high || 0) + 
    (signals.decision_urgency || 0);
  
  let urgency: 'Low' | 'Moderate' | 'High' = 'Moderate';
  if (urgencyScore >= 4) urgency = 'High';
  else if (urgencyScore <= 1) urgency = 'Low';
  
  const readiness = readinessIndicators.decision_readiness;
  
  let interpretation = '';
  if (readiness === 'High' && urgency === 'Low') {
    interpretation = 'You have clarity and time—use it wisely to explore 2-3 specific directions.';
  } else if (readiness === 'High' && urgency === 'High') {
    interpretation = 'You\'re ready and need to act—focus on immediate next steps.';
  } else if (readiness === 'Low' && urgency === 'High') {
    interpretation = 'Urgency is high but clarity is low—prioritize gaining clarity over rushing decisions.';
  } else if (readiness === 'Low' && urgency === 'Low') {
    interpretation = 'Take time to build clarity—no need to rush.';
  } else {
    interpretation = 'Start exploring 2-3 directions seriously, but don\'t force a final choice yet.';
  }
  
  return { readiness, urgency, interpretation };
}

// =====================================================
// MAIN ANALYTICS FUNCTION
// =====================================================

export function computeBAY3Analytics(
  responses: BAY3Responses
): BAY3Analytics {
  // Step 1: Calculate signals
  const signals = calculateSignals(responses);
  
  // Step 2: Calculate domain scores
  const domainScores = calculateDomainScores(signals);
  
  // Step 3: Generate insight cards
  const insightCards = generateInsightCards(domainScores, signals);
  
  // Step 4: Generate interest snapshot
  const interestSnapshot = generateInterestSnapshot(signals);
  
  // Step 5: Generate readiness indicators
  const readinessIndicators = generateReadinessIndicators(domainScores, signals);
  
  // Step 6: Compute categories
  const categories = computeCategories(domainScores, signals);
  
  // Step 7: Generate parent summary
  const parentSummary = generateParentSummary(signals, readinessIndicators, categories);
  
  // Step 8: Generate synthesis
  const synthesis = {
    title: 'What This Means at This Stage',
    bullets: [
      'You are past exploration and entering a decision-support phase.',
      readinessIndicators.structure_need === 'High' 
        ? 'Paths with defined progression will feel safer than open-ended ones.'
        : 'You can handle some ambiguity while building clarity.',
      'Clarity will come from structure, not waiting.',
    ],
  };
  
  // Step 9: Generate enhancement data
  const comparisonContext = generateComparisonContext(signals);
  const timeSensitivity = generateTimeSensitivity(signals);
  const decisionReadinessVsUrgency = generateDecisionReadinessVsUrgency(signals, readinessIndicators);
  
  return {
    insight_cards: insightCards,
    interest_snapshot: interestSnapshot,
    synthesis,
    readiness_indicators: readinessIndicators,
    domain_scores: domainScores,
    categories,
    parent_summary: parentSummary,
    comparison_context: comparisonContext,
    time_sensitivity: timeSensitivity,
    decision_readiness_vs_urgency: decisionReadinessVsUrgency,
    metadata: {
      generated_at: new Date().toISOString(),
      confidence_score: 0.85,
    },
  };
}

