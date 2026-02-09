/**
 * NEET 12TH STUDENTS SIGNAL AGGREGATION ENGINE
 * 
 * Time-aware signal mapping specifically for Class 12 students.
 * Focuses on foundation strength, time efficiency, early gap identification,
 * and board-NEET balance.
 */

import { FinalSignals, SignalBands, TagExtraction, UserContext } from '../types/signals';

// NOTE: neet-12th-diagnostic-questions data file is planned for future implementation
// Temporary Question type until the data file is created
interface Question {
  id: string;
  question: string;
  type: string;
  options?: Array<{ label: string; value: string; tags?: string[] }>;
  tags?: string[];
};

/**
 * 12th-specific signal bands
 */
export interface Class12thSignalBands extends SignalBands {
  // Foundation signals
  foundationStrength: number; // 0-100: Overall foundation (11th + 12th)
  eleventhRetention: number; // 0-100: 11th syllabus retention
  twelfthProgress: number; // 0-100: 12th syllabus completion
  subjectBalance: number; // 0-100: Balance across Bio/Chem/Phys
  
  // Time efficiency signals
  timeEfficiency: number; // 0-100: How efficiently time is used
  studyHoursUtilization: number; // 0-100: Effective use of study hours
  weekendUtilization: number; // 0-100: Weekend time usage
  revisionFrequency: number; // 0-100: How often they revise
  
  // Board-NEET balance signals
  boardNEETBalance: number; // 0-100: Balance between board and NEET prep
  dualPreparationStress: number; // 0-100: Stress from managing both
  priorityClarity: number; // 0-100: Clear understanding of priorities
  
  // Early gap identification signals
  gapAwareness: number; // 0-100: Awareness of weak areas
  weaknessIdentification: number; // 0-100: Ability to identify weaknesses
  earlyInterventionReadiness: number; // 0-100: Ready to fix gaps early
  
  // Strategic signals
  strategicPlanning: number; // 0-100: Quality of study strategy
  chapterPrioritization: number; // 0-100: Strategic chapter selection
  timeRemainingAwareness: number; // 0-100: Realistic time perception
  
  // Current performance signals
  currentMockAverage: number; // 0-720: Current mock score
  mockTestExperience: number; // 0-100: Number of mocks taken
  scoreStability: number; // 0-100: Consistency across mocks
  
  // Mindset signals
  firstAttemptConfidence: number; // 0-100: Confidence for first attempt
  stressManagement: number; // 0-100: How well they handle stress
  motivationLevel: number; // 0-100: Current motivation
  peerPressureHandling: number; // 0-100: Handling peer/family pressure
}

/**
 * Extract tags from 12th student responses
 */
export function extract12thTags(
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
 * Calculate foundation strength score
 */
function calculateFoundationStrength(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'strong_11th_foundation', 'good_retention', 'high_12th_progress',
    'ahead_of_schedule', 'strong_biology', 'strong_chemistry', 'strong_physics',
    'subject_strength', 'high_mock_score', 'strong_preparation'
  ];
  
  const negativeTags = [
    'weak_11th_foundation', 'poor_retention', 'low_12th_progress',
    'behind_schedule', 'weak_biology', 'weak_chemistry', 'weak_physics',
    'weak_all_subjects', 'low_mock_score', 'weak_preparation'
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
 * Calculate 11th retention score
 */
function calculateEleventhRetention(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = ['strong_11th_foundation', 'good_retention'];
  const negativeTags = ['weak_11th_foundation', 'poor_retention', 'significant_gaps', 'major_gaps'];
  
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
 * Calculate 12th progress score
 */
function calculateTwelfthProgress(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = ['high_12th_progress', 'ahead_of_schedule', 'on_track'];
  const negativeTags = ['low_12th_progress', 'behind_schedule', 'significantly_behind'];
  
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
 * Calculate time efficiency score
 */
function calculateTimeEfficiency(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_study_hours', 'dedicated_prep', 'high_weekend_utilization',
    'maximized_time', 'high_revision_frequency', 'good_retention_strategy',
    'high_discipline', 'good_time_management', 'strategic_prioritization'
  ];
  
  const negativeTags = [
    'low_study_hours', 'limited_prep', 'low_weekend_utilization',
    'wasted_weekend', 'low_revision_frequency', 'poor_retention_strategy',
    'low_discipline', 'poor_time_management', 'no_prioritization'
  ];
  
  for (const extraction of tagExtractions) {
    if (positiveTags.includes(extraction.tag)) {
      score += 7 * extraction.count;
    }
    if (negativeTags.includes(extraction.tag)) {
      score -= 7 * extraction.count;
    }
  }
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Calculate board-NEET balance score
 */
function calculateBoardNEETBalance(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = ['neet_priority', 'strategic_balance', 'balanced_approach'];
  const negativeTags = ['boards_priority', 'neet_neglected', 'equal_balance'];
  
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
 * Calculate gap awareness score
 */
function calculateGapAwareness(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'data_driven_identification', 'strategic_approach', 'self_aware_identification',
    'reflective_approach', 'no_avoidance', 'confrontational_approach'
  ];
  
  const negativeTags = [
    'no_identification', 'lack_of_awareness', 'chapter_avoidance',
    'comfort_zone_issue', 'fear_based_skipping'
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
 * Calculate current mock average from responses
 */
function calculateCurrentMockAverage(tagExtractions: TagExtraction[]): number {
  // Map tags to approximate scores
  const scoreMap: Record<string, number> = {
    'high_mock_score': 600,
    'strong_preparation': 580,
    'moderate_mock_score': 500,
    'decent_preparation': 480,
    'low_mock_score': 400,
    'weak_preparation': 380,
    'very_low_mock_score': 300,
    'very_weak_preparation': 280,
    'no_mock_data': 400, // Default if no mocks
    'unknown_readiness': 400
  };
  
  let totalScore = 0;
  let count = 0;
  
  for (const extraction of tagExtractions) {
    if (scoreMap[extraction.tag] !== undefined) {
      totalScore += scoreMap[extraction.tag] * extraction.count;
      count += extraction.count;
    }
  }
  
  return count > 0 ? Math.round(totalScore / count) : 400;
}

/**
 * Calculate first attempt confidence
 */
function calculateFirstAttemptConfidence(tagExtractions: TagExtraction[]): number {
  let score = 50;
  
  const positiveTags = [
    'high_confidence', 'positive_mindset', 'confident', 'very_confident',
    'goal_oriented', 'intrinsic_motivation', 'resilient', 'growth_mindset'
  ];
  
  const negativeTags = [
    'low_confidence', 'anxious_mindset', 'worried', 'very_worried',
    'overwhelmed_mindset', 'anxiety_issue', 'panic_prone', 'defeatist_mindset'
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
 * Aggregate signals for NEET 12th students
 */
export function aggregate12thSignals(
  responses: Record<string, string | string[]>,
  questions: Question[],
  context: UserContext
): FinalSignals {
  // Extract tags
  const tagExtractions = extract12thTags(responses, questions);
  
  // Calculate 12th-specific signals
  const foundationStrength = calculateFoundationStrength(tagExtractions);
  const eleventhRetention = calculateEleventhRetention(tagExtractions);
  const twelfthProgress = calculateTwelfthProgress(tagExtractions);
  const timeEfficiency = calculateTimeEfficiency(tagExtractions);
  const boardNEETBalance = calculateBoardNEETBalance(tagExtractions);
  const gapAwareness = calculateGapAwareness(tagExtractions);
  const currentMockAverage = calculateCurrentMockAverage(tagExtractions);
  const firstAttemptConfidence = calculateFirstAttemptConfidence(tagExtractions);
  
  // Calculate standard signal bands (map to standard format)
  const standardBands: SignalBands = {
    academic: Math.round((foundationStrength + eleventhRetention + twelfthProgress) / 3),
    cognitive: Math.round((gapAwareness + timeEfficiency) / 2),
    mindset: Math.round((firstAttemptConfidence + boardNEETBalance) / 2),
    habits: Math.round(timeEfficiency),
    rank: Math.round((currentMockAverage / 720) * 100),
  };
  
  // Build 12th-specific signal bands
  const class12thBands: Class12thSignalBands = {
    ...standardBands,
    foundationStrength,
    eleventhRetention,
    twelfthProgress,
    subjectBalance: standardBands.academic,
    timeEfficiency,
    studyHoursUtilization: timeEfficiency,
    weekendUtilization: timeEfficiency,
    revisionFrequency: timeEfficiency,
    boardNEETBalance,
    dualPreparationStress: 100 - boardNEETBalance,
    priorityClarity: boardNEETBalance,
    gapAwareness,
    weaknessIdentification: gapAwareness,
    earlyInterventionReadiness: gapAwareness,
    strategicPlanning: timeEfficiency,
    chapterPrioritization: timeEfficiency,
    timeRemainingAwareness: firstAttemptConfidence,
    currentMockAverage,
    mockTestExperience: standardBands.habits,
    scoreStability: standardBands.habits,
    firstAttemptConfidence,
    stressManagement: firstAttemptConfidence,
    motivationLevel: firstAttemptConfidence,
    peerPressureHandling: firstAttemptConfidence,
  };
  
  return {
    signalBands: class12thBands as any,
    tagExtractions,
    userContext: context,
    calculationDetails: {
      version: '1.0',
      tagWeightsUsed: {} as Record<string, number>,
      formula: '12th_students_specific',
      normalization: 'standard',
    },
    conflictFlags: {
      hasConflicts: false,
      conflicts: [],
    },
  };
}

