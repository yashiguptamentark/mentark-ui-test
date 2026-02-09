/**
 * JEE REPEATER SIGNAL AGGREGATION ENGINE
 * 
 * Psychology-aware signal mapping specifically for JEE repeaters.
 * Understands emotional recovery, strategic changes, and improvement trajectories for JEE Main and Advanced.
 */

import { Question } from '../data/jee-repeater-diagnostic-questions';
import { FinalSignals, SignalBands, TagExtraction, UserContext } from '../types/signals';

/**
 * JEE Repeater-specific signal bands
 */
export interface JEERepeaterSignalBands extends SignalBands {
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
  problemSolvingImprovement: number; // 0-100: Problem-solving speed/accuracy improvement
  
  // Academic signals (current state) - JEE specific
  currentMockAverage: number; // 0-300: Current JEE Main mock score
  scoreStability: number; // 0-100: Consistency across mocks
  revisionEffectiveness: number; // 0-100: How well they revise
  numericalAccuracy: number; // 0-100: Calculation accuracy
  problemSolvingSpeed: number; // 0-100: Speed of solving problems
  
  // Behavioral signals
  revisionFrequency: number; // 0-100: How often they revise
  practiceIntensity: number; // 0-100: Practice question frequency
  mockTestRegularity: number; // 0-100: Mock test frequency
  selfAssessmentAccuracy: number; // 0-100: How accurately they assess themselves
}

/**
 * Extract tags from JEE repeater responses
 */
export function extractJEERepeaterTags(
  responses: Record<string, string | string[]>,
  questions: Question[]
): TagExtraction[] {
  const allTags: string[] = [];
  const tagToQuestions: Record<string, string[]> = {};

  for (const [questionId, selectedValue] of Object.entries(responses)) {
    const question = questions.find(q => q.id === questionId);
    if (!question) continue;

    // Handle both single and multi-select responses
    const selectedValues = Array.isArray(selectedValue) ? selectedValue : [selectedValue];
    
    for (const value of selectedValues) {
      const selectedOption = question.options.find(opt => opt.value === value);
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
 * Calculate emotional recovery signals
 */
function calculateEmotionalRecovery(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'recovered', 'positive', 'motivated', 'confident', 'focused',
    'emotional_stability', 'stress_managed', 'resilient'
  ];
  
  const negativeTags = [
    'negative', 'demotivated', 'stressed', 'anxious', 'doubtful',
    'emotional_instability', 'high_stress', 'fragile'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.some(tag => extraction.tag.includes(tag))) {
      score += 8 * extraction.count;
    }
    if (negativeTags.some(tag => extraction.tag.includes(tag))) {
      score -= 8 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate strategic effectiveness
 */
function calculateStrategyEffectiveness(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strategy_working', 'improved', 'better', 'effective', 'focused',
    'clear_plan', 'strategic', 'prioritized'
  ];
  
  const negativeTags = [
    'strategy_not_working', 'same', 'worse', 'ineffective', 'confused',
    'no_plan', 'random', 'unfocused'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.some(tag => extraction.tag.includes(tag))) {
      score += 7 * extraction.count;
    }
    if (negativeTags.some(tag => extraction.tag.includes(tag))) {
      score -= 7 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate improvement trajectory
 */
function calculateImprovementTrajectory(tagExtractions: TagExtraction[]): number {
  let score = 0; // Start at 0 (neutral)
  
  const positiveTags = [
    'improved', 'better', 'increased', 'progress', 'growth',
    'mastery_increased', 'coverage_increased', 'clarity_increased'
  ];
  
  const negativeTags = [
    'same', 'worse', 'decreased', 'regression', 'decline',
    'mastery_same', 'coverage_same', 'clarity_same'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.some(tag => extraction.tag.includes(tag))) {
      score += 10 * extraction.count;
    }
    if (negativeTags.some(tag => extraction.tag.includes(tag))) {
      score -= 10 * extraction.count;
    }
  }
  
  return Math.max(-100, Math.min(100, score));
}

/**
 * Calculate academic current state
 */
function calculateAcademicState(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strong', 'good', 'excellent', 'mastered', 'clear',
    'high_score', 'stable', 'accurate', 'fast'
  ];
  
  const negativeTags = [
    'weak', 'poor', 'confused', 'unclear', 'low_score',
    'unstable', 'inaccurate', 'slow'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.some(tag => extraction.tag.includes(tag))) {
      score += 6 * extraction.count;
    }
    if (negativeTags.some(tag => extraction.tag.includes(tag))) {
      score -= 6 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate behavioral signals
 */
function calculateBehavioralSignals(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'regular', 'frequent', 'consistent', 'disciplined', 'accurate',
    'high_frequency', 'systematic', 'organized'
  ];
  
  const negativeTags = [
    'irregular', 'rare', 'inconsistent', 'undisciplined', 'inaccurate',
    'low_frequency', 'random', 'disorganized'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.some(tag => extraction.tag.includes(tag))) {
      score += 7 * extraction.count;
    }
    if (negativeTags.some(tag => extraction.tag.includes(tag))) {
      score -= 7 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Aggregate signals for JEE repeater
 */
export function aggregateJEERepeaterSignals(
  responses: Record<string, string>,
  questions: Question[],
  context: UserContext
): FinalSignals {
  // Extract tags
  const tagExtractions = extractJEERepeaterTags(responses, questions);
  
  // Calculate JEE repeater-specific signals
  const emotionalRecovery = calculateEmotionalRecovery(tagExtractions);
  const strategyEffectiveness = calculateStrategyEffectiveness(tagExtractions);
  const improvementTrajectory = calculateImprovementTrajectory(tagExtractions);
  const academicState = calculateAcademicState(tagExtractions);
  const behavioralSignals = calculateBehavioralSignals(tagExtractions);
  
  // Calculate standard signal bands (map to standard format)
  const standardBands: SignalBands = {
    academic: Math.round((academicState + strategyEffectiveness) / 2),
    cognitive: Math.round((academicState + behavioralSignals) / 2),
    mindset: Math.round((emotionalRecovery + strategyEffectiveness) / 2),
    habits: Math.round(behavioralSignals),
    rank: Math.round((improvementTrajectory + 100) / 2), // Convert -100 to +100 range to 0-100
  };
  
  // Build JEE repeater-specific signal bands
  const jeeRepeaterBands: JEERepeaterSignalBands = {
    ...standardBands,
    emotionalRecovery,
    confidenceRecovery: emotionalRecovery,
    motivationLevel: emotionalRecovery,
    stressManagement: emotionalRecovery,
    strategyEffectiveness,
    chapterPrioritization: strategyEffectiveness,
    focusClarity: strategyEffectiveness,
    timeAllocation: strategyEffectiveness,
    mockScoreImprovement: improvementTrajectory,
    chapterMasteryImprovement: Math.max(0, improvementTrajectory + 50), // Convert to 0-100
    syllabusCoverageImprovement: Math.max(0, improvementTrajectory + 50),
    conceptClarityImprovement: Math.max(0, improvementTrajectory + 50),
    problemSolvingImprovement: Math.max(0, improvementTrajectory + 50),
    currentMockAverage: Math.round(academicState * 3), // Convert 0-100 to 0-300 (JEE Main score)
    scoreStability: academicState,
    revisionEffectiveness: behavioralSignals,
    numericalAccuracy: academicState,
    problemSolvingSpeed: academicState,
    revisionFrequency: behavioralSignals,
    practiceIntensity: behavioralSignals,
    mockTestRegularity: behavioralSignals,
    selfAssessmentAccuracy: behavioralSignals,
  };
  
  return {
    signalBands: jeeRepeaterBands as any,
    tagExtractions,
    userContext: context,
    calculationDetails: {
      version: '1.0',
      tagWeightsUsed: {} as Record<string, number>,
      formula: 'jee_repeater_specific',
      normalization: 'standard',
    },
    conflictFlags: {
      hasConflicts: false,
      conflicts: [],
    },
  };
}

