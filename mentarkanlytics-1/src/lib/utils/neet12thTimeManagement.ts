/**
 * NEET 12TH STUDENTS TIME MANAGEMENT OPTIMIZATION
 * 
 * Optimizes remaining time for Class 12 students.
 * Focus: Board-NEET balance, priority-based scheduling, quick wins.
 */

import { FinalSignals } from '../types/signals';
import { Class12thSignalBands } from './neet12thSignalEngine';
import { ChapterAnalysis, getTopPriorityChapters12th, getQuickWinChapters12th } from './neet12thChapterAnalysis';

export interface TimeOptimization {
  remainingMonths: number;
  totalStudyHours: number;
  recommendedDailyHours: number;
  boardNEETSplit: {
    neetPercentage: number;
    boardPercentage: number;
  };
  weeklySchedule: {
    weekdays: {
      neetHours: number;
      boardHours: number;
      revisionHours: number;
    };
    weekends: {
      neetHours: number;
      boardHours: number;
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
}

/**
 * Calculate time optimization for 12th students
 */
export function optimizeTimeFor12th(
  finalSignals: FinalSignals,
  chapters: ChapterAnalysis[],
  monthsRemaining: number = 6
): TimeOptimization {
  const signals = finalSignals.signalBands as any as Class12thSignalBands;
  
  // Calculate total available hours
  const totalDays = monthsRemaining * 30;
  const weekdays = Math.floor(totalDays * 5 / 7);
  const weekends = Math.floor(totalDays * 2 / 7);
  
  // Base study hours (adjust based on time efficiency signal)
  const baseWeekdayHours = signals.timeEfficiency > 60 ? 4 : 3;
  const baseWeekendHours = signals.timeEfficiency > 60 ? 8 : 6;
  
  const totalWeekdayHours = weekdays * baseWeekdayHours;
  const totalWeekendHours = weekends * baseWeekendHours;
  const totalStudyHours = totalWeekdayHours + totalWeekendHours;
  
  // Calculate board-NEET split based on balance signal
  let neetPercentage = 70; // Default
  if (signals.boardNEETBalance < 40) {
    neetPercentage = 50; // More balanced
  } else if (signals.boardNEETBalance > 70) {
    neetPercentage = 85; // NEET focused
  }
  
  const boardPercentage = 100 - neetPercentage;
  
  // Calculate weekly schedule
  const weeklySchedule = {
    weekdays: {
      neetHours: Math.round((baseWeekdayHours * neetPercentage) / 100),
      boardHours: Math.round((baseWeekdayHours * boardPercentage) / 100),
      revisionHours: Math.round(baseWeekdayHours * 0.2), // 20% revision
    },
    weekends: {
      neetHours: Math.round((baseWeekendHours * neetPercentage) / 100),
      boardHours: Math.round((baseWeekendHours * boardPercentage) / 100),
      revisionHours: Math.round(baseWeekendHours * 0.3), // 30% revision on weekends
    },
  };
  
  // Get priority chapters
  const priorityChapters = getTopPriorityChapters12th(chapters, 10);
  const quickWins = getQuickWinChapters12th(chapters);
  
  // Build priority actions
  const priorityActions: TimeOptimization['priorityActions'] = [];
  
  // Add quick wins first
  quickWins.slice(0, 3).forEach((ch, idx) => {
    priorityActions.push({
      action: `Master ${ch.chapter} (${ch.subject})`,
      priority: 'high',
      timeRequired: ch.timeRequired,
      expectedImpact: `+${ch.scoreImpact} marks potential`,
    });
  });
  
  // Add critical chapters
  priorityChapters
    .filter(ch => ch.priority === 'critical')
    .slice(0, 3)
    .forEach((ch) => {
      priorityActions.push({
        action: `Strengthen ${ch.chapter} (${ch.subject})`,
        priority: 'critical',
        timeRequired: ch.timeRequired,
        expectedImpact: `+${ch.scoreImpact} marks potential`,
      });
    });
  
  // Add time management actions
  if (signals.timeEfficiency < 50) {
    priorityActions.push({
      action: 'Improve study schedule discipline',
      priority: 'high',
      timeRequired: 'Ongoing',
      expectedImpact: '20-30% efficiency improvement',
    });
  }
  
  if (signals.revisionFrequency < 50) {
    priorityActions.push({
      action: 'Establish daily revision routine',
      priority: 'high',
      timeRequired: '30 min daily',
      expectedImpact: 'Better retention and recall',
    });
  }
  
  // Identify time wasters
  const timeWasters: string[] = [];
  if (signals.timeEfficiency < 50) {
    timeWasters.push('Inefficient study methods');
  }
  if (signals.weekendUtilization < 50) {
    timeWasters.push('Underutilized weekends');
  }
  if (signals.revisionFrequency < 40) {
    timeWasters.push('Lack of regular revision');
  }
  if (signals.chapterPrioritization < 50) {
    timeWasters.push('No clear chapter priorities');
  }
  
  // Generate efficiency tips
  const efficiencyTips: string[] = [];
  if (signals.timeEfficiency < 60) {
    efficiencyTips.push('Use Pomodoro technique (25 min study, 5 min break)');
    efficiencyTips.push('Eliminate phone distractions during study hours');
  }
  if (signals.revisionFrequency < 50) {
    efficiencyTips.push('Spend 20% of study time on revision');
    efficiencyTips.push('Create weekly revision schedule');
  }
  if (signals.weekendUtilization < 60) {
    efficiencyTips.push('Utilize weekends for intensive NEET prep');
    efficiencyTips.push('Dedicate 6-8 hours on weekends');
  }
  if (signals.chapterPrioritization < 50) {
    efficiencyTips.push('Focus on high-weightage chapters first');
    efficiencyTips.push('Tackle quick-win chapters for momentum');
  }
  
  return {
    remainingMonths: monthsRemaining,
    totalStudyHours,
    recommendedDailyHours: baseWeekdayHours,
    boardNEETSplit: {
      neetPercentage,
      boardPercentage,
    },
    weeklySchedule,
    priorityActions,
    timeWasters,
    efficiencyTips,
  };
}

