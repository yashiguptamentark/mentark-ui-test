/**
 * JEE 12TH SIGNAL AGGREGATION ENGINE
 * 
 * Time-aware signal mapping specifically for JEE 12th students.
 * Understands time urgency, board-JEE balance, problem-solving speed, and strategic prioritization.
 */

import { FinalSignals, SignalBands, TagExtraction, UserContext } from '../types/signals';

// NOTE: jee-12th-diagnostic-questions data file is planned for future implementation
// Temporary Question interface until the data file is created
interface Question {
  id: string;
  question: string;
  type: string;
  options?: Array<{ label: string; value: string; tags?: string[] }>;
  tags?: string[];
};

/**
 * JEE 12th-specific signal bands
 */
export interface JEE12thSignalBands extends SignalBands {
  // Foundation signals
  eleventhFoundationStrength: number; // 0-100: How strong is 11th foundation
  twelfthSyllabusCompletion: number; // 0-100: How much of 12th is completed
  subjectStability: {
    mathematics: number; // 0-100
    physics: number; // 0-100
    chemistry: number; // 0-100
  };
  problemSolvingSpeed: number; // 0-100: Speed of solving problems
  numericalAccuracy: number; // 0-100: Accuracy in calculations
  
  // Time management signals
  timeEfficiency: number; // 0-100: How efficient is time usage
  boardJEEBalance: number; // 0-100: 0 = too much boards, 100 = too much JEE, 50 = balanced
  dailyStudyHours: number; // Numeric: Hours per day
  revisionTimeAllocation: number; // 0-100: Percentage of time for revision
  practiceTimeAllocation: number; // 0-100: Percentage of time for problem-solving
  
  // Problem-solving signals
  dailyProblemCount: number; // Numeric: Problems solved per day
  problemSolvingSpeedPerHour: number; // Numeric: Problems per hour
  mockTestFrequency: number; // Per month
  accuracyRate: number; // 0-100: Accuracy in mocks
  difficultyPreference: {
    easy: number; // 0-100
    medium: number; // 0-100
    hard: number; // 0-100
  };
  
  // Strategic signals
  weightageAwareness: number; // 0-100: Knowledge of high-weightage chapters
  chapterPrioritization: number; // 0-100: Strategic chapter selection
  quickWinAwareness: number; // 0-100: Knowledge of quick-win chapters
  strategicFocus: number; // 0-100: Focus on right chapters
  
  // Study efficiency signals
  revisionFrequency: number; // 0-100: How often they revise
  revisionEffectiveness: number; // 0-100: How effective is revision
  studyEfficiency: number; // 0-100: Overall study efficiency
  mistakeLearning: number; // 0-100: How well they learn from mistakes
  
  // Motivation signals
  targetRankClarity: number; // 0-100: How clear is target rank
  improvementConfidence: number; // 0-100: Confidence in improvement
  motivationLevel: number; // 0-100: Current motivation
  stressManagement: number; // 0-100: How well they manage stress
}

/**
 * Extract tags from JEE 12th responses
 */
export function extractJEE12thTags(
  responses: Record<string, string | string[]>,
  questions: Question[]
): TagExtraction[] {
  const allTags: string[] = [];
  const tagToQuestions: Record<string, string[]> = {};

  for (const [questionId, selectedValue] of Object.entries(responses)) {
    const question = questions.find(q => q.id === questionId);
    if (!question || !question.options) continue;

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
 * Calculate foundation strength
 */
function calculateFoundationStrength(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strong_11th_foundation', 'high_12th_progress', 'good_retention',
    'solid_base', 'ahead_of_schedule', 'good_pace'
  ];
  
  const negativeTags = [
    'weak_11th_foundation', 'low_12th_progress', 'significant_gaps',
    'behind_schedule', 'needs_acceleration', 'urgent_catchup'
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
 * Calculate problem-solving speed
 */
function calculateProblemSolvingSpeed(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_speed', 'good_pace', 'time_management_strong',
    'very_fast', 'excellent_speed', 'time_efficient'
  ];
  
  const negativeTags = [
    'low_speed', 'poor_pace', 'time_management_weak',
    'very_slow', 'critical_pace', 'time_management_critical'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.some(tag => extraction.tag.includes(tag))) {
      score += 10 * extraction.count;
    }
    if (negativeTags.some(tag => extraction.tag.includes(tag))) {
      score -= 10 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate time efficiency
 */
function calculateTimeEfficiency(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_efficiency', 'good_focus', 'productive',
    'very_efficient', 'adequate_focus', 'mostly_productive'
  ];
  
  const negativeTags = [
    'low_efficiency', 'poor_focus', 'wasteful',
    'very_low_efficiency', 'very_poor_focus', 'critical_waste'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.some(tag => extraction.tag.includes(tag))) {
      score += 9 * extraction.count;
    }
    if (negativeTags.some(tag => extraction.tag.includes(tag))) {
      score -= 9 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate board-JEE balance
 */
function calculateBoardJEEBalance(tagExtractions: TagExtraction[]): number {
  let score = 50; // 50 = balanced
  
  const jeeFocusedTags = [
    'jee_focused', 'minimal_boards', 'strategic_balance',
    'jee_heavy', 'moderate_boards'
  ];
  
  const boardFocusedTags = [
    'boards_focused', 'less_jee', 'imbalanced',
    'equal_split', 'balanced_focus'
  ];
  
  for (const extraction of tagExtractions) {
    if (jeeFocusedTags.some(tag => extraction.tag.includes(tag))) {
      score += 10 * extraction.count; // More JEE focused
    }
    if (boardFocusedTags.some(tag => extraction.tag.includes(tag))) {
      score -= 10 * extraction.count; // More board focused
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate daily problem count
 */
function calculateDailyProblemCount(tagExtractions: TagExtraction[]): number {
  let count = 30; // Default
  
  const highCountTags = ['very_high_problem_count', 'intensive_practice', 'excellent'];
  const moderateCountTags = ['high_problem_count', 'good_practice', 'adequate'];
  const lowCountTags = ['moderate_problem_count', 'limited_practice', 'needs_increase'];
  const veryLowCountTags = ['low_problem_count', 'critical_increase'];
  
  for (const extraction of tagExtractions) {
    if (highCountTags.some(tag => extraction.tag.includes(tag))) {
      count = 100;
      break;
    }
    if (moderateCountTags.some(tag => extraction.tag.includes(tag))) {
      count = 50;
    }
    if (lowCountTags.some(tag => extraction.tag.includes(tag))) {
      count = 30;
    }
    if (veryLowCountTags.some(tag => extraction.tag.includes(tag))) {
      count = 15;
    }
  }
  
  return count;
}

/**
 * Calculate strategic signals
 */
function calculateStrategicSignals(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_weightage_awareness', 'strategic_knowledge', 'excellent',
    'strategic_focus', 'weightage_aware', 'smart',
    'strategic_selection', 'smart_prioritization'
  ];
  
  const negativeTags = [
    'low_weightage_awareness', 'limited_knowledge', 'needs_improvement',
    'no_strategy', 'unfocused', 'critical_improvement',
    'random_approach', 'no_prioritization'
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
 * Calculate study efficiency
 */
function calculateStudyEfficiency(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_revision_frequency', 'excellent_retention', 'strong',
    'excellent_revision', 'comprehensive', 'active_learning',
    'excellent_mistake_learning', 'thorough_analysis'
  ];
  
  const negativeTags = [
    'low_revision_frequency', 'limited_retention', 'needs_increase',
    'poor_revision', 'negligent', 'passive_learning',
    'poor_mistake_learning', 'no_analysis'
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
 * Calculate motivation signals
 */
function calculateMotivationSignals(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_confidence', 'positive_mindset', 'strong',
    'high_motivation', 'strong_drive', 'excellent',
    'excellent_stress_management', 'resilient'
  ];
  
  const negativeTags = [
    'low_confidence', 'negative_mindset', 'needs_improvement',
    'low_motivation', 'weak_drive', 'critical_improvement',
    'poor_stress_management', 'very_vulnerable'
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
 * Aggregate signals for JEE 12th
 */
export function aggregateJEE12thSignals(
  responses: Record<string, string>,
  questions: Question[],
  context: UserContext
): FinalSignals {
  // Extract tags
  const tagExtractions = extractJEE12thTags(responses, questions);
  
  // Calculate signals
  const foundationStrength = calculateFoundationStrength(tagExtractions);
  const problemSolvingSpeed = calculateProblemSolvingSpeed(tagExtractions);
  const timeEfficiency = calculateTimeEfficiency(tagExtractions);
  const boardJEEBalance = calculateBoardJEEBalance(tagExtractions);
  const dailyProblemCount = calculateDailyProblemCount(tagExtractions);
  const strategicSignals = calculateStrategicSignals(tagExtractions);
  const studyEfficiency = calculateStudyEfficiency(tagExtractions);
  const motivationSignals = calculateMotivationSignals(tagExtractions);
  
  // Calculate subject stability (infer from responses)
  const subjectStability = {
    mathematics: foundationStrength,
    physics: foundationStrength,
    chemistry: foundationStrength,
  };
  
  // Calculate standard signal bands
  const standardBands: SignalBands = {
    academic: Math.round((foundationStrength + studyEfficiency) / 2),
    cognitive: Math.round((problemSolvingSpeed + timeEfficiency) / 2),
    mindset: Math.round((motivationSignals + boardJEEBalance) / 2),
    habits: Math.round((studyEfficiency + timeEfficiency) / 2),
    rank: Math.round((foundationStrength + problemSolvingSpeed + strategicSignals) / 3),
  };
  
  // Build JEE 12th-specific signal bands
  const jee12thBands: JEE12thSignalBands = {
    ...standardBands,
    eleventhFoundationStrength: foundationStrength,
    twelfthSyllabusCompletion: foundationStrength,
    subjectStability,
    problemSolvingSpeed,
    numericalAccuracy: problemSolvingSpeed, // Infer from problem-solving speed
    timeEfficiency,
    boardJEEBalance,
    dailyStudyHours: 6, // Default, can be inferred from responses
    revisionTimeAllocation: 20, // Default 20%
    practiceTimeAllocation: 40, // Default 40%
    dailyProblemCount,
    problemSolvingSpeedPerHour: Math.round(dailyProblemCount / 4), // Assume 4 hours practice
    mockTestFrequency: 4, // Default per month
    accuracyRate: 70, // Default
    difficultyPreference: {
      easy: 30,
      medium: 50,
      hard: 20,
    },
    weightageAwareness: strategicSignals,
    chapterPrioritization: strategicSignals,
    quickWinAwareness: strategicSignals,
    strategicFocus: strategicSignals,
    revisionFrequency: studyEfficiency,
    revisionEffectiveness: studyEfficiency,
    studyEfficiency,
    mistakeLearning: studyEfficiency,
    targetRankClarity: motivationSignals,
    improvementConfidence: motivationSignals,
    motivationLevel: motivationSignals,
    stressManagement: motivationSignals,
  };
  
  return {
    signalBands: jee12thBands as any,
    tagExtractions,
    userContext: context,
    calculationDetails: {
      version: '1.0',
      tagWeightsUsed: {} as Record<string, number>,
      formula: 'jee_12th_specific',
      normalization: 'standard',
    },
    conflictFlags: {
      hasConflicts: false,
      conflicts: [],
    },
  };
}

