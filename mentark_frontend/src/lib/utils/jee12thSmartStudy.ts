/**
 * JEE 12TH STUDENTS SMART STUDY STRATEGY ENGINE
 * 
 * Generates personalized smart study strategies for JEE Class 12 students.
 * Focus: Problem-solving strategy, revision methods, formula retention,
 * mock test strategy, and board-JEE balance.
 */

import { FinalSignals } from '../types/signals';
import { JEE12thSignalBands } from './jee12thSignalEngine';
import { JEE12thChapterAnalysis, getTopPriorityJEE12thChapters, getQuickWinJEE12thChapters } from './jee12thChapterAnalysis';

export interface JEE12thSmartStudyStrategy {
  overallApproach: string;
  problemSolvingStrategy: {
    dailyTarget: string;
    difficultyProgression: string;
    subjectDistribution: string;
    timePerProblem: string;
    recommendations: string[];
  };
  revisionStrategy: {
    dailyRevision: string;
    weeklyRevision: string;
    monthlyRevision: string;
    method: string; // Problems vs theory
    recommendations: string[];
  };
  formulaRetention: {
    strategy: string;
    frequency: string;
    method: string;
    recommendations: string[];
  };
  mockTestStrategy: {
    frequency: string;
    analysisMethod: string;
    improvementTracking: string;
    recommendations: string[];
  };
  boardPreparationStrategy: {
    approach: string;
    timeAllocation: string;
    integrationWithJEE: string;
    recommendations: string[];
  };
  conceptVsProblemBalance: {
    currentBalance: string;
    recommendedBalance: string;
    strategy: string;
  };
  efficiencyTips: string[];
}

/**
 * Generate smart study strategy for JEE 12th students
 */
export function generateJEE12thSmartStudyStrategy(
  finalSignals: FinalSignals,
  chapters: JEE12thChapterAnalysis[]
): JEE12thSmartStudyStrategy {
  const signals = finalSignals.signalBands as any as JEE12thSignalBands;
  
  // Determine overall approach
  let overallApproach = '';
  if (signals.studyEfficiency >= 70 && signals.problemSolvingSpeed >= 60) {
    overallApproach = 'You have a good study strategy. Focus on maintaining consistency, increasing problem count, and optimizing speed.';
  } else if (signals.studyEfficiency >= 50) {
    overallApproach = 'Your study strategy needs improvement. Focus on increasing problem-solving practice and strategic chapter prioritization.';
  } else {
    overallApproach = 'You need to develop a smart study strategy. Start with high-weightage chapters, increase daily problem count, and establish regular revision.';
  }
  
  // Problem-solving strategy
  const currentProblemCount = signals.dailyProblemCount || 30;
  const targetProblemCount = Math.max(50, currentProblemCount + 20);
  
  const problemSolvingStrategy = {
    dailyTarget: `Aim for ${targetProblemCount} problems per day. Start with ${currentProblemCount} and gradually increase.`,
    difficultyProgression: signals.difficultyPreference?.hard > 30
      ? 'You\'re focusing on hard problems. Maintain this but ensure you also practice medium problems for speed.'
      : 'Start with easy-medium mix, gradually increase to medium-hard. Focus on speed for easy, accuracy for hard.',
    subjectDistribution: `Mathematics: ${Math.round(targetProblemCount * 0.4)}, Physics: ${Math.round(targetProblemCount * 0.35)}, Chemistry: ${Math.round(targetProblemCount * 0.25)}`,
    timePerProblem: signals.problemSolvingSpeed < 50
      ? 'Aim for 3-4 minutes per problem. Practice time-bound sessions to improve speed.'
      : 'Maintain 2-3 minutes per problem. Focus on accuracy while maintaining speed.',
    recommendations: [
      'Solve problems in 2-3 hour focused blocks',
      'Time yourself for each problem',
      'Analyze mistakes immediately after solving',
      'Maintain a problem-solving log',
      'Focus on previous year JEE questions',
    ],
  };
  
  // Revision strategy
  const revisionStrategy = {
    dailyRevision: signals.revisionFrequency >= 60
      ? '30 minutes daily: Revise formulas and solve 5-10 problems from previous chapters'
      : 'Start with 20 minutes daily: Revise formulas and solve 3-5 problems',
    weeklyRevision: '2-3 hours on weekends: Revise all chapters covered this week through problem-solving',
    monthlyRevision: 'Full day monthly: Solve previous year papers and revise weak chapters',
    method: signals.revisionEffectiveness >= 60
      ? 'Problem-based revision (80% problems, 20% theory) - Most effective for JEE'
      : 'Start with problem-based revision. Solve problems again rather than just reading theory.',
    recommendations: [
      'Revise through problem-solving, not just reading',
      'Focus on formulas and key concepts during revision',
      'Solve problems from weak chapters regularly',
      'Maintain a revision schedule',
    ],
  };
  
  // Formula retention
  const formulaRetention = {
    strategy: signals.revisionFrequency >= 60
      ? 'Daily formula revision (15-20 minutes) + Application through problems'
      : 'Start with daily formula revision (10-15 minutes) + Weekly formula tests',
    frequency: 'Daily - 15-20 minutes',
    method: 'Write formulas daily + Solve problems using those formulas + Weekly formula tests',
    recommendations: [
      'Create formula sheets for each subject',
      'Revise formulas daily (morning routine)',
      'Apply formulas immediately through problems',
      'Test yourself weekly on formulas',
    ],
  };
  
  // Mock test strategy
  const mockTestStrategy = {
    frequency: signals.mockTestFrequency >= 2
      ? 'Maintain 2-3 mocks per week. This is excellent for JEE preparation.'
      : 'Increase to 2-3 mocks per week. Essential for JEE success.',
    analysisMethod: signals.accuracyRate >= 70
      ? 'Analyze every question: Correct answers (verify method), Wrong answers (understand mistake), Unattempted (time management)'
      : 'Focus on wrong answers: Understand why you made mistakes, practice similar problems, improve accuracy',
    improvementTracking: 'Track: Score, Accuracy, Time management, Weak chapters, Improvement trends',
    recommendations: [
      'Take mocks in exam-like conditions',
      'Analyze mocks thoroughly (2-3 hours analysis per mock)',
      'Focus on time management during mocks',
      'Identify weak chapters from mock analysis',
      'Track improvement over time',
    ],
  };
  
  // Board preparation strategy
  const boardJEESplit = signals.boardJEEBalance < 40 ? 50 : signals.boardJEEBalance > 70 ? 85 : 70;
  const boardPercentage = 100 - boardJEESplit;
  
  const boardPreparationStrategy = {
    approach: boardJEESplit >= 70
      ? 'Focus primarily on JEE. Use board prep to reinforce JEE concepts (high overlap chapters).'
      : 'Balance both. Use high-overlap chapters for dual benefit. Allocate specific time for board-specific topics.',
    timeAllocation: `${boardPercentage}% boards, ${boardJEESplit}% JEE`,
    integrationWithJEE: 'Focus on chapters with high board-JEE overlap. Use board theory to reinforce JEE concepts.',
    recommendations: [
      'Prioritize chapters with high board-JEE overlap',
      'Use board exam prep to strengthen JEE foundation',
      'Allocate specific time for board-specific topics',
      'Practice board exam papers for time management',
    ],
  };
  
  // Concept vs problem balance
  const conceptVsProblemBalance = {
    currentBalance: signals.studyEfficiency >= 60
      ? 'You have a good balance. Maintain focus on problem-solving while ensuring concept clarity.'
      : 'You need to balance concepts and problems better. Focus more on problem-solving practice.',
    recommendedBalance: '30% concepts, 70% problem-solving (JEE-specific)',
    strategy: 'Learn concepts while solving problems. Don\'t spend too much time on theory. Apply immediately through problems.',
  };
  
  // Efficiency tips
  const efficiencyTips: string[] = [
    'Solve problems in time-bound sessions (2-3 hours)',
    'Focus on high-weightage chapters with board overlap',
    'Use mock tests to identify and prioritize weak areas',
    'Revise formulas daily (15-20 minutes)',
    'Analyze mistakes immediately after solving',
    'Maintain problem-solving log to track progress',
    'Practice previous year JEE papers regularly',
    'Focus on numerical accuracy - double-check calculations',
  ];
  
  return {
    overallApproach,
    problemSolvingStrategy,
    revisionStrategy,
    formulaRetention,
    mockTestStrategy,
    boardPreparationStrategy,
    conceptVsProblemBalance,
    efficiencyTips,
  };
}

