/**
 * JEE 12TH STUDY PATTERN ANALYZER
 * 
 * Generates personalized study patterns for JEE 12th students accounting for:
 * - Board-JEE dual preparation balance
 * - Time constraints (limited hours, approaching exams)
 * - Syllabus overlap optimization
 * - Learning style from signals
 * - Problem-solving strategy
 * - Mock test strategy
 */

import { FinalSignals } from '../types/signals';
import { JEE12thPsychologyProfile } from './jee12thPsychologyAnalyzer';
import { JEE12thContext } from './jee12thContextBuilder';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface LearningStyle {
  preferredApproach: string;
  cognitiveAlignment: string[];
  explanation: string;
}

export interface StudySchedule {
  dailyStructure: string;
  totalHours: number;
  boardHours: number;
  jeeHours: number;
  revisionHours: number;
  subjectDistribution: {
    mathematics: { hours: number; priority: 'high' | 'medium' | 'low'; focus: string };
    physics: { hours: number; priority: 'high' | 'medium' | 'low'; focus: string };
    chemistry: { hours: number; priority: 'high' | 'medium' | 'low'; focus: string };
  };
  weeklyPlan: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  boardJEEBalance: string;
}

export interface ProblemSolvingStrategy {
  dailyTarget: number;
  boardJEESplit: {
    boardProblems: number;
    jeeProblems: number;
  };
  difficultyProgression: string;
  timePerProblem: string;
  recommendations: string[];
}

export interface MockTestStrategy {
  frequency: string;
  boardMockFrequency: string;
  jeeMockFrequency: string;
  analysisMethod: string;
  improvementTracking: string;
}

export interface JEE12thStudyPattern {
  learningStyle: LearningStyle;
  studySchedule: StudySchedule;
  problemSolvingStrategy: ProblemSolvingStrategy;
  mockTestStrategy: MockTestStrategy;
  efficiencyTips: string[];
  burnoutPrevention: string[];
}

/**
 * Analyze learning style
 */
function analyzeLearningStyle(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile
): LearningStyle {
  const cognitiveAlignment: string[] = [];
  let preferredApproach = '';
  
  const academic = signals.signalBands.academic || 50;
  const cognitive = signals.signalBands.cognitive || 50;
  const habits = signals.signalBands.habits || 50;
  
  // Determine approach based on signals
  if (academic > 70 && habits < 50) {
    preferredApproach = 'Conceptual understanding + time management optimization';
    cognitiveAlignment.push('conceptual_understanding', 'time_optimization');
  } else if (habits > 70 && academic < 50) {
    preferredApproach = 'Practice-focused with concept revision';
    cognitiveAlignment.push('practice_focused', 'revision');
  } else if (psychology.psychologicalBarriers.boardJEEBalanceConfusion) {
    preferredApproach = 'Syllabus overlap optimization + balanced practice';
    cognitiveAlignment.push('overlap_optimization', 'balanced_approach');
  } else {
    preferredApproach = 'Balanced approach: Board preparation + JEE practice + strategic revision';
    cognitiveAlignment.push('balanced_learning', 'strategic_revision');
  }
  
  const explanation = `Based on your signals, you benefit from ${preferredApproach.toLowerCase()}. ` +
    `Your ${cognitiveAlignment.join(' and ')} strengths align with this approach. ` +
    `This strategy helps you balance board exams and JEE preparation effectively.`;
  
  return {
    preferredApproach,
    cognitiveAlignment,
    explanation
  };
}

/**
 * Generate study schedule with board-JEE balance
 */
function generateStudySchedule(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): StudySchedule {
  const signals_typed = signals.signalBands as any;
  const totalHours = signals_typed.dailyStudyHours || 6;
  
  // Board-JEE split based on context
  const boardHours = Math.round(totalHours * (context.boardJEEBalance.recommendedSplit.boardFocus / 100));
  const jeeHours = Math.round(totalHours * (context.boardJEEBalance.recommendedSplit.jeeFocus / 100));
  const revisionHours = Math.round(totalHours * 0.2); // 20% for revision
  
  // Calculate subject scores
  const subjectScores = calculateJEESubjectScores(signals);
  const mathScore = subjectScores.Mathematics || 50;
  const physicsScore = subjectScores.Physics || 50;
  const chemistryScore = subjectScores.Chemistry || 50;
  
  // Identify weak subject
  const weakSubject = mathScore < physicsScore && mathScore < chemistryScore ? 'Mathematics' :
                     physicsScore < chemistryScore ? 'Physics' : 'Chemistry';
  
  // Subject distribution (split between board and JEE focus)
  const subjectHours = (boardHours + jeeHours) * 0.8; // 80% to subjects, 20% to revision
  
  const subjectDistribution = {
    mathematics: {
      hours: weakSubject === 'Mathematics' ? subjectHours * 0.35 : subjectHours * 0.3,
      priority: weakSubject === 'Mathematics' ? 'high' as const : 'medium' as const,
      focus: weakSubject === 'Mathematics' 
        ? 'Board fundamentals + JEE problem practice' 
        : 'Maintain strength + quick revision'
    },
    physics: {
      hours: weakSubject === 'Physics' ? subjectHours * 0.35 : subjectHours * 0.3,
      priority: weakSubject === 'Physics' ? 'high' as const : 'medium' as const,
      focus: weakSubject === 'Physics'
        ? 'Board concepts + JEE numerical practice'
        : 'Maintain strength + speed practice'
    },
    chemistry: {
      hours: weakSubject === 'Chemistry' ? subjectHours * 0.35 : subjectHours * 0.3,
      priority: weakSubject === 'Chemistry' ? 'high' as const : 'medium' as const,
      focus: weakSubject === 'Chemistry'
        ? 'Board reactions + JEE mechanism practice'
        : 'Maintain strength + formula practice'
    }
  };
  
  // Weekly plan (balance board and JEE)
  const weeklyPlan = {
    monday: `${boardHours}h board prep + ${jeeHours}h JEE practice + ${Math.round(revisionHours)}h revision`,
    tuesday: `${boardHours}h board prep + ${jeeHours}h JEE practice + ${Math.round(revisionHours)}h revision`,
    wednesday: `${boardHours}h board prep + ${jeeHours}h JEE practice + ${Math.round(revisionHours)}h revision`,
    thursday: `${boardHours}h board prep + ${jeeHours}h JEE practice + ${Math.round(revisionHours)}h revision`,
    friday: `${boardHours}h board prep + ${jeeHours}h JEE practice + ${Math.round(revisionHours)}h revision`,
    saturday: 'Mock test day: Board mock OR JEE mock + analysis',
    sunday: 'Full day: Weak subject focus + revision + planning for next week'
  };
  
  const boardJEEBalance = `Board: ${boardHours}h/day (${Math.round((boardHours / totalHours) * 100)}%) | JEE: ${jeeHours}h/day (${Math.round((jeeHours / totalHours) * 100)}%)`;
  
  return {
    dailyStructure: `Morning: ${boardHours}h board preparation. Afternoon: ${jeeHours}h JEE practice. Evening: ${revisionHours}h revision + planning.`,
    totalHours,
    boardHours,
    jeeHours,
    revisionHours,
    subjectDistribution,
    weeklyPlan,
    boardJEEBalance
  };
}

/**
 * Generate problem-solving strategy
 */
function generateProblemSolvingStrategy(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): ProblemSolvingStrategy {
  const signals_typed = signals.signalBands as any;
  const currentProblemCount = signals_typed.dailyProblemCount || 20;
  const targetProblemCount = Math.max(30, currentProblemCount + 10);
  
  // Board-JEE split
  const boardProblems = Math.round(targetProblemCount * 0.3); // 30% board-style
  const jeeProblems = Math.round(targetProblemCount * 0.7); // 70% JEE-style
  
  // Difficulty progression
  let difficultyProgression = '';
  if (psychology.emotionalState.confidenceLevel === 'low') {
    difficultyProgression = 'Start with easy-medium mix (build confidence), gradually increase to medium-hard';
  } else {
    difficultyProgression = 'Focus on medium-hard mix (board + JEE level)';
  }
  
  // Time per problem
  const timePerProblem = 'Board: 3-4 min/problem | JEE: 2-3 min/problem (time-bound practice)';
  
  // Recommendations
  const recommendations: string[] = [
    'Solve board-style problems for concept clarity',
    'Practice JEE problems for speed and accuracy',
    'Focus on high-overlap chapters first',
    'Time yourself for each problem',
    'Analyze mistakes immediately after solving'
  ];
  
  if (psychology.psychologicalBarriers.boardJEEBalanceConfusion) {
    recommendations.push('Use board preparation to strengthen JEE fundamentals');
  }
  
  return {
    dailyTarget: targetProblemCount,
    boardJEESplit: {
      boardProblems,
      jeeProblems
    },
    difficultyProgression,
    timePerProblem,
    recommendations
  };
}

/**
 * Generate mock test strategy
 */
function generateMockTestStrategy(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): MockTestStrategy {
  const signals_typed = signals.signalBands as any;
  const mockFrequency = signals_typed.mockTestFrequency || 2; // Per month
  
  // Frequency
  const boardMockFrequency = context.timeConstraints.monthsUntilBoard <= 2 ? 'Weekly' : 'Bi-weekly';
  const jeeMockFrequency = mockFrequency >= 4 ? 'Weekly' : 'Bi-weekly';
  
  // Analysis method
  const analysisMethod = 'After each mock: (1) Analyze mistakes (conceptual/calculation/careless), (2) Identify weak chapters, (3) Note time management issues, (4) Create action plan';
  
  // Improvement tracking
  const improvementTracking = 'Track: Score trend, rank trend, subject-wise performance, board-JEE balance, time management improvement';
  
  return {
    frequency: `${boardMockFrequency} board mocks + ${jeeMockFrequency} JEE mocks`,
    boardMockFrequency,
    jeeMockFrequency,
    analysisMethod,
    improvementTracking
  };
}

/**
 * Generate efficiency tips
 */
function generateEfficiencyTips(
  signals: FinalSignals,
  context: JEE12thContext
): string[] {
  const tips: string[] = [];
  
  // Time management
  if (context.timeConstraints.timePressure === 'high') {
    tips.push('Use time-blocking: Allocate specific hours for board and JEE');
    tips.push('Prioritize high-overlap chapters to maximize efficiency');
  }
  
  // Board-JEE balance
  if (context.boardJEEBalance.currentSplit.balance !== 'balanced') {
    tips.push('Adjust board-JEE split based on approaching exams');
    tips.push('Use board preparation to strengthen JEE fundamentals');
  }
  
  // General
  tips.push('Use Pomodoro technique: 25 min study + 5 min break');
  tips.push('Take regular breaks to avoid burnout');
  tips.push('Maintain a study log to track progress');
  tips.push('Leverage syllabus overlap - study once, benefit twice');
  
  return tips;
}

/**
 * Generate burnout prevention tips
 */
function generateBurnoutPreventionTips(psychology: JEE12thPsychologyProfile): string[] {
  const tips: string[] = [];
  
  if (psychology.psychologicalBarriers.burnoutRisk) {
    tips.push('Take one day off per week (complete rest)');
    tips.push('Maintain 7-8 hours of sleep daily');
    tips.push('Include light physical activity (walking, stretching)');
  }
  
  if (psychology.emotionalState.stressLevel === 'high') {
    tips.push('Practice stress management techniques (deep breathing, meditation)');
    tips.push('Don\'t compare yourself with others - focus on your own progress');
  }
  
  tips.push('Listen to your body - if exhausted, take a break');
  tips.push('Maintain hobbies or interests outside of studies');
  
  return tips;
}

/**
 * Main function: Generate JEE 12th study pattern
 */
export function generateJEE12thStudyPattern(
  finalSignals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): JEE12thStudyPattern {
  const learningStyle = analyzeLearningStyle(finalSignals, psychology);
  const studySchedule = generateStudySchedule(finalSignals, psychology, context);
  const problemSolvingStrategy = generateProblemSolvingStrategy(finalSignals, psychology, context);
  const mockTestStrategy = generateMockTestStrategy(finalSignals, psychology, context);
  const efficiencyTips = generateEfficiencyTips(finalSignals, context);
  const burnoutPrevention = generateBurnoutPreventionTips(psychology);
  
  return {
    learningStyle,
    studySchedule,
    problemSolvingStrategy,
    mockTestStrategy,
    efficiencyTips,
    burnoutPrevention
  };
}


