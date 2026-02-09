/**
 * NEET REPEATER SIGNAL AGGREGATION ENGINE
 * 
 * Psychology-aware signal mapping specifically for repeaters.
 * Understands emotional recovery, strategic changes, and improvement trajectories.
 */

import { Question } from '../data/neet-repeater-diagnostic-questions';
import { FinalSignals, SignalBands, TagExtraction, UserContext } from '../types/signals';

/**
 * Repeater-specific signal bands
 */
export interface RepeaterSignalBands extends SignalBands {
  // Recovery signals
  emotionalRecovery: number; // 0-100: How well they've recovered emotionally
  confidenceRecovery: number; // 0-100: Confidence level recovery
  motivationLevel: number; // 0-100: Current motivation
  stressManagement: number; // 0-100: How well they manage stress
  
  // Strategic signals
  strategyEffectiveness: number; // 0-100: Is new strategy working
  chapterPrioritization: number; // 0-100: Strategic focus on right chapters
  focusClarity: number; // 0-100: Clear understanding of what to focus on
  timeAllocation: number; // 0-100: Optimal time distribution
  
  // Improvement signals
  mockScoreImprovement: number; // -100 to +100: Improvement trajectory
  chapterMasteryImprovement: number; // 0-100: Chapter coverage increase
  syllabusCoverageImprovement: number; // 0-100: Syllabus completion increase
  conceptClarityImprovement: number; // 0-100: Understanding improvement
  
  // Academic signals (current state)
  currentMockAverage: number; // 0-720: Current mock score
  scoreStability: number; // 0-100: Consistency across mocks
  revisionEffectiveness: number; // 0-100: How well they revise
  
  // Behavioral signals
  revisionFrequency: number; // 0-100: How often they revise
  practiceIntensity: number; // 0-100: Practice question frequency
  mockTestRegularity: number; // 0-100: Mock test frequency
  selfAssessmentAccuracy: number; // 0-100: How accurately they assess themselves
}

/**
 * Extract tags from repeater responses
 */
export function extractRepeaterTags(
  responses: Record<string, string>,
  questions: Question[]
): TagExtraction[] {
  const allTags: string[] = [];
  const tagToQuestions: Record<string, string[]> = {};

  for (const [questionId, selectedValue] of Object.entries(responses)) {
    const question = questions.find(q => q.id === questionId);
    if (!question) continue;

    const selectedOption = question.options.find(opt => opt.value === selectedValue);
    if (!selectedOption || !selectedOption.tags) continue;

    for (const tag of selectedOption.tags) {
      allTags.push(tag);
      
      if (!tagToQuestions[tag]) {
        tagToQuestions[tag] = [];
      }
      if (!tagToQuestions[tag].includes(questionId)) {
        tagToQuestions[tag].push(questionId);
      }
    }
  }

  // Count tag occurrences
  const tagCounts: Record<string, number> = {};
  for (const tag of allTags) {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  }

  // Build tag extractions
  const extractions: TagExtraction[] = [];
  for (const [tag, count] of Object.entries(tagCounts)) {
    extractions.push({
      tag,
      count,
      sourceQuestionIds: tagToQuestions[tag] || []
    });
  }

  return extractions;
}

/**
 * Calculate emotional recovery score
 */
function calculateEmotionalRecovery(tagExtractions: TagExtraction[]): number {
  let score = 50; // Base score
  
  // Positive indicators
  const positiveTags = [
    'high_confidence_recovery', 'positive_mindset', 'confident',
    'supportive', 'high_self_perceived_improvement', 'very_confident'
  ];
  
  // Negative indicators
  const negativeTags = [
    'anxiety_high', 'stigma_high', 'emotional_burden', 'ashamed',
    'very_low_confidence', 'self_doubt', 'critical_concern'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 10 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 10 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate confidence recovery score
 */
function calculateConfidenceRecovery(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_confidence_recovery', 'confident', 'very_confident',
    'confidence_high', 'positive_mindset'
  ];
  
  const negativeTags = [
    'anxiety_high', 'very_low_confidence', 'self_doubt',
    'not_confident', 'confidence_very_low'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 12 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 12 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate improvement trajectory
 */
function calculateImprovementTrajectory(tagExtractions: TagExtraction[]): number {
  let score = 0; // Can be negative or positive
  
  const positiveTags = [
    'significant_improvement', 'positive_trajectory', 'much_better',
    'moderate_improvement', 'steady_progress', 'slightly_better'
  ];
  
  const negativeTags = [
    'no_improvement', 'stagnation_concern', 'regression',
    'critical_concern', 'strategy_failure', 'worse'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 25 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 30 * extraction.count;
    }
  }
  
  return Math.max(-100, Math.min(100, score));
}

/**
 * Calculate strategy effectiveness
 */
function calculateStrategyEffectiveness(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strategy_change', 'strategic_focus', 'targeted_improvement',
    'strategic_thinking', 'score_maximization', 'gap_filling_strategy'
  ];
  
  const negativeTags = [
    'no_strategy_change', 'stagnation_risk', 'no_strategic_focus',
    'scattered_approach', 'no_strategic_awareness'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 10 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 10 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate chapter prioritization score
 */
function calculateChapterPrioritization(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strategic_focus', 'targeted_improvement', 'weak_chapters',
    'high_weightage', 'strategic_thinking', 'gap_filling_strategy'
  ];
  
  const negativeTags = [
    'no_strategic_focus', 'scattered_approach', 'dont_know',
    'no_strategic_awareness', 'comfort_zone_issue'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 8 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 8 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate current mock average from responses
 */
function calculateCurrentMockAverage(tagExtractions: TagExtraction[]): number {
  // Map tags to approximate scores
  const scoreMap: Record<string, number> = {
    'very_high_current_score': 675,
    'high_current_score': 625,
    'moderate_current_score': 575,
    'low_current_score': 525,
    'very_low_current_score': 450,
    'excellent_performance': 675,
    'strong_performance': 625,
    'decent_performance': 575,
    'weak_performance': 525,
    'very_weak_performance': 450,
  };
  
  for (const extraction of tagExtractions) {
    if (scoreMap[extraction.tag]) {
      return scoreMap[extraction.tag];
    }
  }
  
  return 500; // Default
}

/**
 * Calculate score stability
 */
function calculateScoreStability(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_consistency', 'reliable_performance', 'very_stable',
    'stable', 'decent_reliability'
  ];
  
  const negativeTags = [
    'low_consistency', 'unreliable_performance', 'fluctuating',
    'very_unstable', 'high_variance', 'critical_issue'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 15 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 15 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate revision effectiveness
 */
function calculateRevisionEffectiveness(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_revision_frequency', 'good_retention_strategy', 'regular',
    'high_revision_ratio', 'strong_foundation'
  ];
  
  const negativeTags = [
    'low_revision_frequency', 'poor_retention_strategy', 'rare',
    'no_revision', 'critical_retention_issue', 'very_low_revision_ratio'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 12 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 12 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate standard signal bands (academic, cognitive, mindset, habits, rank)
 */
function calculateStandardBands(tagExtractions: TagExtraction[]): {
  academic: number;
  cognitive: number;
  mindset: number;
  habits: number;
  rank: number;
} {
  // Simplified calculation - in production, use full tag dictionary
  let academic = 50;
  let cognitive = 50;
  let mindset = 50;
  let habits = 50;
  let rank = 50;
  
  for (const extraction of tagExtractions) {
    const tag = extraction.tag;
    const impact = 5 * extraction.count;
    
    // Academic signals
    if (tag.includes('biology') || tag.includes('chemistry') || tag.includes('physics') || 
        tag.includes('chapter') || tag.includes('syllabus') || tag.includes('concept')) {
      if (tag.includes('strong') || tag.includes('high') || tag.includes('good')) {
        academic += impact;
      } else if (tag.includes('weak') || tag.includes('low') || tag.includes('gap')) {
        academic -= impact;
      }
    }
    
    // Cognitive signals
    if (tag.includes('memory') || tag.includes('recall') || tag.includes('thinking') || 
        tag.includes('analysis') || tag.includes('reasoning')) {
      if (tag.includes('strong') || tag.includes('high') || tag.includes('good')) {
        cognitive += impact;
      } else if (tag.includes('weak') || tag.includes('low')) {
        cognitive -= impact;
      }
    }
    
    // Mindset signals
    if (tag.includes('stress') || tag.includes('confidence') || tag.includes('anxiety') || 
        tag.includes('pressure') || tag.includes('emotional')) {
      if (tag.includes('low') || tag.includes('high_confidence') || tag.includes('stable')) {
        mindset += impact;
      } else if (tag.includes('high_stress') || tag.includes('panic') || tag.includes('anxiety')) {
        mindset -= impact;
      }
    }
    
    // Habits signals
    if (tag.includes('revision') || tag.includes('practice') || tag.includes('routine') || 
        tag.includes('study') || tag.includes('mock')) {
      if (tag.includes('regular') || tag.includes('high') || tag.includes('good')) {
        habits += impact;
      } else if (tag.includes('rare') || tag.includes('low') || tag.includes('no')) {
        habits -= impact;
      }
    }
    
    // Rank signals
    if (tag.includes('score') || tag.includes('rank') || tag.includes('performance') || 
        tag.includes('improvement') || tag.includes('mock')) {
      if (tag.includes('high') || tag.includes('improvement') || tag.includes('better')) {
        rank += impact;
      } else if (tag.includes('low') || tag.includes('worse') || tag.includes('regression')) {
        rank -= impact;
      }
    }
  }
  
  return {
    academic: Math.max(0, Math.min(100, academic)),
    cognitive: Math.max(0, Math.min(100, cognitive)),
    mindset: Math.max(0, Math.min(100, mindset)),
    habits: Math.max(0, Math.min(100, habits)),
    rank: Math.max(0, Math.min(100, rank)),
  };
}

/**
 * Aggregate signals for NEET repeater
 */
export function aggregateRepeaterSignals(
  responses: Record<string, string>,
  questions: Question[],
  userContext: UserContext
): FinalSignals {
  // Extract tags
  const tagExtractions = extractRepeaterTags(responses, questions);
  
  // Calculate standard bands
  const standardBands = calculateStandardBands(tagExtractions);
  
  // Calculate repeater-specific bands
  const repeaterBands: Partial<RepeaterSignalBands> = {
    ...standardBands,
    emotionalRecovery: calculateEmotionalRecovery(tagExtractions),
    confidenceRecovery: calculateConfidenceRecovery(tagExtractions),
    motivationLevel: calculateConfidenceRecovery(tagExtractions), // Similar logic
    stressManagement: 100 - (standardBands.mindset < 50 ? 50 - standardBands.mindset : 0),
    strategyEffectiveness: calculateStrategyEffectiveness(tagExtractions),
    chapterPrioritization: calculateChapterPrioritization(tagExtractions),
    focusClarity: calculateChapterPrioritization(tagExtractions), // Similar logic
    timeAllocation: standardBands.habits, // Use habits as proxy
    mockScoreImprovement: calculateImprovementTrajectory(tagExtractions),
    chapterMasteryImprovement: standardBands.academic, // Use academic as proxy
    syllabusCoverageImprovement: standardBands.academic, // Use academic as proxy
    conceptClarityImprovement: standardBands.cognitive, // Use cognitive as proxy
    currentMockAverage: calculateCurrentMockAverage(tagExtractions),
    scoreStability: calculateScoreStability(tagExtractions),
    revisionEffectiveness: calculateRevisionEffectiveness(tagExtractions),
    revisionFrequency: calculateRevisionEffectiveness(tagExtractions), // Similar logic
    practiceIntensity: standardBands.habits, // Use habits as proxy
    mockTestRegularity: standardBands.habits, // Use habits as proxy
    selfAssessmentAccuracy: 70, // Default - could be calculated from consistency
  };
  
  return {
    signalBands: repeaterBands as SignalBands,
    tagExtractions,
    conflictFlags: {
      hasConflicts: false,
      conflicts: []
    },
    userContext: {
      ...userContext,
    },
    calculationDetails: {
      version: '1.0',
      tagWeightsUsed: {} as Record<string, number>,
      formula: 'neet_repeater_specific',
      normalization: 'standard',
    }
  };
}

