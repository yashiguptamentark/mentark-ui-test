/**
 * JEE 11TH STUDENTS SMART STUDY STRATEGY ENGINE
 * 
 * Generates personalized smart study strategies for Class 11 JEE students.
 * Focus: Strategic chapter prioritization, efficient learning methods,
 * revision planning, and time optimization for JEE Main and Advanced.
 */

import { FinalSignals } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';
import { ChapterAnalysisJEE11th, getTopPriorityChaptersJEE11th, getFoundationChaptersJEE11th, getQuickWinChaptersJEE11th } from './jee11thChapterAnalysis';

export interface SmartStudyStrategyJEE {
  overallApproach: string;
  chapterPrioritization: {
    foundationFirst: string[];
    highImpactNext: string[];
    quickWins: string[];
    maintainChapters: string[];
  };
  learningMethods: {
    forMath: string;
    forPhysics: string;
    forChemistry: string;
    general: string[];
  };
  revisionPlan: {
    dailyRevision: string;
    weeklyRevision: string;
    monthlyRevision: string;
    strategy: string;
  };
  timeOptimization: {
    dailySchedule: string;
    weeklyPlan: string;
    efficiencyTips: string[];
  };
  simplificationStrategies: string[];
}

/**
 * Generate smart study strategy for JEE 11th students
 */
export function generateSmartStudyStrategyJEE(
  finalSignals: FinalSignals,
  chapters: ChapterAnalysisJEE11th[]
): SmartStudyStrategyJEE {
  const signals = finalSignals.signalBands as any as Class11thJEESignalBands;
  
  // Get prioritized chapters
  const foundationChapters = getFoundationChaptersJEE11th(chapters);
  const priorityChapters = getTopPriorityChaptersJEE11th(chapters, 15);
  const quickWins = getQuickWinChaptersJEE11th(chapters);
  const maintainChapters = chapters.filter(ch => ch.currentReadiness >= 70).slice(0, 10);
  
  // Determine overall approach
  let overallApproach = '';
  if (signals.studyStrategyQuality >= 70) {
    overallApproach = 'You have a good study strategy. Focus on maintaining consistency and optimizing your approach further for JEE.';
  } else if (signals.studyStrategyQuality >= 50) {
    overallApproach = 'Your study strategy needs improvement. Focus on strategic prioritization and efficient learning methods for JEE.';
  } else {
    overallApproach = 'You need to develop a smart study strategy. Start with foundation chapters and build systematically for JEE.';
  }
  
  // Learning methods based on critical thinking
  const mathMethod = signals.criticalThinkingAbility >= 60
    ? 'Focus on understanding concepts deeply, then practice JEE-level problems. Master problem-solving techniques.'
    : 'Start with NCERT basics, understand concepts, then practice progressively harder problems.';
  
  const physicsMethod = signals.criticalThinkingAbility >= 60
    ? 'Understand concepts first, then solve numericals systematically. Focus on problem-solving approach, not just formulas.'
    : 'Learn formulas with their applications. Practice numericals regularly to build problem-solving skills.';
  
  const chemistryMethod = signals.criticalThinkingAbility >= 60
    ? 'Understand mechanisms step-by-step. For Organic, focus on electron movement. For Physical, master concepts before calculations.'
    : 'Memorize key reactions first, then understand the logic. Practice balancing equations and mechanisms.';
  
  const generalMethods: string[] = [];
  if (signals.conceptualClarity < 50) {
    generalMethods.push('Focus on understanding before memorization');
  }
  if (signals.revisionStrategy < 50) {
    generalMethods.push('Establish regular revision schedule');
  }
  if (signals.timeEfficiency < 50) {
    generalMethods.push('Use Pomodoro technique for focused study');
  }
  if (signals.chapterPrioritization < 50) {
    generalMethods.push('Prioritize foundation chapters first');
  }
  
  // Revision plan
  const dailyRevision = signals.revisionStrategy >= 60
    ? '30 minutes daily revision of previous day topics and formulas'
    : 'Start with 20 minutes daily revision, gradually increase';
  
  const weeklyRevision = '2 hours on weekends for weekly revision of all topics covered and practice problems';
  const monthlyRevision = 'Full day monthly revision of all completed chapters with mock tests';
  
  const revisionStrategy = signals.revisionStrategy >= 60
    ? 'You have a good revision strategy. Maintain consistency and increase frequency for weak topics.'
    : 'Build a systematic revision plan. Start with daily revision, then weekly, then monthly.';
  
  // Time optimization
  const dailySchedule = signals.dedicationLevel >= 60
    ? '4-5 hours daily: 2 hours new topics, 1 hour practice problems, 30 min revision, 30 min weak areas'
    : '3-4 hours daily: 1.5 hours new topics, 1 hour practice problems, 30 min revision';
  
  const weeklyPlan = 'Weekdays: Focus on new topics. Weekends: Intensive practice and revision of weak areas.';
  
  const efficiencyTips: string[] = [];
  if (signals.timeEfficiency < 50) {
    efficiencyTips.push('Eliminate distractions during study time');
    efficiencyTips.push('Use active recall instead of passive reading');
    efficiencyTips.push('Take short breaks every 45-50 minutes');
  }
  if (signals.chapterPrioritization < 50) {
    efficiencyTips.push('Focus on foundation chapters first');
    efficiencyTips.push('Tackle quick-win chapters for momentum');
  }
  if (signals.learningMethod < 50) {
    efficiencyTips.push('Understand concepts before memorizing formulas');
    efficiencyTips.push('Practice problems immediately after learning');
  }
  
  // Simplification strategies
  const simplificationStrategies: string[] = [];
  simplificationStrategies.push('Break complex chapters into smaller topics');
  simplificationStrategies.push('Use visual aids and diagrams for Physics');
  simplificationStrategies.push('Focus on NCERT first, then JEE-level problems');
  simplificationStrategies.push('Practice problems immediately after learning concepts');
  simplificationStrategies.push('Create formula sheets for quick revision');
  simplificationStrategies.push('Solve previous year JEE questions to understand patterns');
  
  return {
    overallApproach,
    chapterPrioritization: {
      foundationFirst: foundationChapters.slice(0, 10).map(ch => ch.chapter),
      highImpactNext: priorityChapters.filter(ch => !ch.isFoundationChapter).slice(0, 10).map(ch => ch.chapter),
      quickWins: quickWins.map(ch => ch.chapter),
      maintainChapters: maintainChapters.map(ch => ch.chapter),
    },
    learningMethods: {
      forMath: mathMethod,
      forPhysics: physicsMethod,
      forChemistry: chemistryMethod,
      general: generalMethods,
    },
    revisionPlan: {
      dailyRevision,
      weeklyRevision,
      monthlyRevision,
      strategy: revisionStrategy,
    },
    timeOptimization: {
      dailySchedule,
      weeklyPlan,
      efficiencyTips,
    },
    simplificationStrategies,
  };
}

