/**
 * JEE 12TH STUDENTS TIME MANAGEMENT OPTIMIZATION
 * 
 * Optimizes remaining time for Class 12 JEE students.
 * Focus: Board-JEE balance, problem-solving practice time, strategic scheduling.
 */

import { FinalSignals } from '../types/signals';
import { JEE12thSignalBands } from './jee12thSignalEngine';
import { JEE12thChapterAnalysis, getTopPriorityJEE12thChapters, getQuickWinJEE12thChapters } from './jee12thChapterAnalysis';

export interface JEE12thTimeOptimization {
  remainingMonths: number;
  totalStudyHours: number;
  recommendedDailyHours: number;
  boardJEESplit: {
    jeePercentage: number;
    boardPercentage: number;
  };
  weeklySchedule: {
    weekdays: {
      jeeHours: number;
      boardHours: number;
      problemSolvingHours: number;
      revisionHours: number;
    };
    weekends: {
      jeeHours: number;
      boardHours: number;
      problemSolvingHours: number;
      revisionHours: number;
    };
  };
  priorityActions: Array<{
    action: string;
    priority: 'critical' | 'high' | 'medium';
    timeRequired: string;
    expectedImpact: string;
  }>;
  timeWasters: string[];
  efficiencyTips: string[];
  problemSolvingTarget: {
    dailyProblemCount: number;
    weeklyProblemCount: number;
    subjectDistribution: {
      mathematics: number;
      physics: number;
      chemistry: number;
    };
  };
}

/**
 * Calculate time optimization for JEE 12th students
 */
export function optimizeJEE12thTime(
  finalSignals: FinalSignals,
  chapters: JEE12thChapterAnalysis[],
  monthsRemaining: number = 6
): JEE12thTimeOptimization {
  const signals = finalSignals.signalBands as any as JEE12thSignalBands;
  
  // Calculate total available hours
  const totalDays = monthsRemaining * 30;
  const weekdays = Math.floor(totalDays * 5 / 7);
  const weekends = Math.floor(totalDays * 2 / 7);
  
  // Base study hours (adjust based on time efficiency signal)
  const baseWeekdayHours = signals.timeEfficiency > 60 ? 5 : 4;
  const baseWeekendHours = signals.timeEfficiency > 60 ? 9 : 7;
  
  const totalWeekdayHours = weekdays * baseWeekdayHours;
  const totalWeekendHours = weekends * baseWeekendHours;
  const totalStudyHours = totalWeekdayHours + totalWeekendHours;
  
  // Calculate board-JEE split based on balance signal
  let jeePercentage = 70; // Default
  if (signals.boardJEEBalance < 40) {
    jeePercentage = 50; // More balanced (too much boards)
  } else if (signals.boardJEEBalance > 70) {
    jeePercentage = 85; // JEE focused
  }
  
  const boardPercentage = 100 - jeePercentage;
  
  // Calculate weekly schedule
  const weeklySchedule = {
    weekdays: {
      jeeHours: Math.round((baseWeekdayHours * jeePercentage) / 100),
      boardHours: Math.round((baseWeekdayHours * boardPercentage) / 100),
      problemSolvingHours: Math.round((baseWeekdayHours * jeePercentage * 0.6) / 100), // 60% of JEE time for problems
      revisionHours: Math.round(baseWeekdayHours * 0.2), // 20% revision
    },
    weekends: {
      jeeHours: Math.round((baseWeekendHours * jeePercentage) / 100),
      boardHours: Math.round((baseWeekendHours * boardPercentage) / 100),
      problemSolvingHours: Math.round((baseWeekendHours * jeePercentage * 0.7) / 100), // 70% of JEE time for problems
      revisionHours: Math.round(baseWeekendHours * 0.25), // 25% revision
    },
  };
  
  // Identify priority actions
  const priorityActions: Array<{
    action: string;
    priority: 'critical' | 'high' | 'medium';
    timeRequired: string;
    expectedImpact: string;
  }> = [];
  
  const topChapters = getTopPriorityJEE12thChapters(chapters, 5);
  const quickWins = getQuickWinJEE12thChapters(chapters);
  
  // Critical actions
  if (signals.dailyProblemCount < 30) {
    priorityActions.push({
      action: 'Increase daily problem-solving practice to 50+ problems',
      priority: 'critical',
      timeRequired: 'Immediate',
      expectedImpact: 'High - Improves problem-solving speed and accuracy'
    });
  }
  
  if (signals.problemSolvingSpeed < 50) {
    priorityActions.push({
      action: 'Focus on time-bound problem-solving practice',
      priority: 'critical',
      timeRequired: 'Next 2 weeks',
      expectedImpact: 'High - Critical for JEE success'
    });
  }
  
  // High priority actions
  if (topChapters.length > 0) {
    priorityActions.push({
      action: `Focus on high-weightage chapters: ${topChapters.slice(0, 3).map(c => c.chapter).join(', ')}`,
      priority: 'high',
      timeRequired: 'Next 4 weeks',
      expectedImpact: 'High - Maximum score impact'
    });
  }
  
  if (quickWins.length > 0) {
    priorityActions.push({
      action: `Quick wins: ${quickWins.slice(0, 2).map(c => c.chapter).join(', ')}`,
      priority: 'high',
      timeRequired: 'Next 2 weeks',
      expectedImpact: 'Medium-High - Fast score improvement'
    });
  }
  
  if (signals.mockTestFrequency < 2) {
    priorityActions.push({
      action: 'Increase mock test frequency to 2-3 per week',
      priority: 'high',
      timeRequired: 'Immediate',
      expectedImpact: 'High - Essential for JEE preparation'
    });
  }
  
  // Medium priority actions
  if (signals.revisionFrequency < 50) {
    priorityActions.push({
      action: 'Establish regular revision schedule',
      priority: 'medium',
      timeRequired: 'Ongoing',
      expectedImpact: 'Medium - Improves retention'
    });
  }
  
  // Identify time wasters
  const timeWasters: string[] = [];
  if (signals.timeEfficiency < 50) {
    timeWasters.push('Inefficient study methods');
    timeWasters.push('Lack of focused study sessions');
  }
  if (signals.boardJEEBalance < 30 || signals.boardJEEBalance > 80) {
    timeWasters.push('Imbalanced time allocation between boards and JEE');
  }
  if (signals.dailyProblemCount < 20) {
    timeWasters.push('Insufficient problem-solving practice');
  }
  
  // Efficiency tips
  const efficiencyTips: string[] = [
    'Solve problems in time-bound sessions (2-3 hours blocks)',
    'Focus on high-weightage chapters with board overlap for dual benefit',
    'Use mock tests to identify weak areas and prioritize',
    'Revise formulas daily (15-20 minutes)',
    'Analyze mistakes immediately after solving problems',
    'Maintain a problem-solving log to track progress',
  ];
  
  // Problem-solving targets
  const currentProblemCount = signals.dailyProblemCount || 30;
  const targetProblemCount = Math.max(50, currentProblemCount + 20); // Aim for at least 50
  
  const problemSolvingTarget = {
    dailyProblemCount: targetProblemCount,
    weeklyProblemCount: targetProblemCount * 7,
    subjectDistribution: {
      mathematics: Math.round(targetProblemCount * 0.4), // 40% Math
      physics: Math.round(targetProblemCount * 0.35), // 35% Physics
      chemistry: Math.round(targetProblemCount * 0.25), // 25% Chemistry
    },
  };
  
  return {
    remainingMonths: monthsRemaining,
    totalStudyHours,
    recommendedDailyHours: baseWeekdayHours,
    boardJEESplit: {
      jeePercentage,
      boardPercentage,
    },
    weeklySchedule,
    priorityActions,
    timeWasters,
    efficiencyTips,
    problemSolvingTarget,
  };
}

