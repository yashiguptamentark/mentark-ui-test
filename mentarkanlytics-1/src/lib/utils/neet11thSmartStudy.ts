/**
 * NEET 11TH STUDENTS SMART STUDY STRATEGY ENGINE
 * 
 * Generates personalized smart study strategies for Class 11 students.
 * Focus: Strategic chapter prioritization, efficient learning methods,
 * revision planning, and time optimization.
 */

import { FinalSignals } from '../types/signals';
import { Class11thSignalBands } from './neet11thSignalEngine';
import { ChapterAnalysis11th, getTopPriorityChapters11th, getFoundationChapters11th, getQuickWinChapters11th } from './neet11thChapterAnalysis';

export interface SmartStudyStrategy {
  overallApproach: string;
  chapterPrioritization: {
    foundationFirst: string[];
    highImpactNext: string[];
    quickWins: string[];
    maintainChapters: string[];
  };
  learningMethods: {
    forBiology: string;
    forChemistry: string;
    forPhysics: string;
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
 * Generate smart study strategy for 11th students
 */
export function generateSmartStudyStrategy(
  finalSignals: FinalSignals,
  chapters: ChapterAnalysis11th[]
): SmartStudyStrategy {
  const signals = finalSignals.signalBands as any as Class11thSignalBands;
  
  // Get prioritized chapters
  const foundationChapters = getFoundationChapters11th(chapters);
  const priorityChapters = getTopPriorityChapters11th(chapters, 15);
  const quickWins = getQuickWinChapters11th(chapters);
  const maintainChapters = chapters.filter(ch => ch.currentReadiness >= 70).slice(0, 10);
  
  // Determine overall approach
  let overallApproach = '';
  if (signals.studyStrategyQuality >= 70) {
    overallApproach = 'You have a good study strategy. Focus on maintaining consistency and optimizing your approach further.';
  } else if (signals.studyStrategyQuality >= 50) {
    overallApproach = 'Your study strategy needs improvement. Focus on strategic prioritization and efficient learning methods.';
  } else {
    overallApproach = 'You need to develop a smart study strategy. Start with foundation chapters and build systematically.';
  }
  
  // Learning methods based on critical thinking
  const biologyMethod = signals.criticalThinkingAbility >= 60
    ? 'Focus on understanding concepts deeply, then use diagrams and flowcharts to visualize processes.'
    : 'Start with NCERT basics, use mnemonics for memorization, then practice questions.';
  
  const chemistryMethod = signals.criticalThinkingAbility >= 60
    ? 'Understand mechanisms step-by-step. Focus on electron movement and reaction patterns.'
    : 'Memorize key reactions first, then understand the logic behind them through practice.';
  
  const physicsMethod = signals.criticalThinkingAbility >= 60
    ? 'Master concepts first, then solve numericals. Focus on understanding principles, not just formulas.'
    : 'Learn formulas with their applications. Practice numericals regularly to build problem-solving skills.';
  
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
    ? '30 minutes daily revision of previous day topics'
    : 'Start with 20 minutes daily revision, gradually increase';
  
  const weeklyRevision = '2 hours on weekends for weekly revision of all topics covered';
  const monthlyRevision = 'Full day monthly revision of all completed chapters';
  
  const revisionStrategy = signals.revisionStrategy >= 60
    ? 'You have a good revision strategy. Maintain consistency and increase frequency for weak topics.'
    : 'Build a systematic revision plan. Start with daily revision, then weekly, then monthly.';
  
  // Time optimization
  const dailySchedule = signals.dedicationLevel >= 60
    ? '4-5 hours daily: 2 hours new topics, 1 hour practice, 30 min revision, 30 min weak areas'
    : '3-4 hours daily: 1.5 hours new topics, 1 hour practice, 30 min revision';
  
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
    efficiencyTips.push('Understand concepts before memorizing');
    efficiencyTips.push('Use visual aids and diagrams');
  }
  
  // Simplification strategies
  const simplificationStrategies: string[] = [];
  simplificationStrategies.push('Break complex chapters into smaller topics');
  simplificationStrategies.push('Use analogies and real-world examples');
  simplificationStrategies.push('Focus on NCERT first, then advanced');
  simplificationStrategies.push('Practice questions immediately after learning');
  simplificationStrategies.push('Create summary notes for quick revision');
  
  return {
    overallApproach,
    chapterPrioritization: {
      foundationFirst: foundationChapters.slice(0, 10).map(ch => ch.chapter),
      highImpactNext: priorityChapters.filter(ch => !ch.isFoundationChapter).slice(0, 10).map(ch => ch.chapter),
      quickWins: quickWins.map(ch => ch.chapter),
      maintainChapters: maintainChapters.map(ch => ch.chapter),
    },
    learningMethods: {
      forBiology: biologyMethod,
      forChemistry: chemistryMethod,
      forPhysics: physicsMethod,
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

