/**
 * JEE 11TH STUDY PATTERN ANALYZER
 * 
 * Generates personalized study patterns for JEE 11th students accounting for:
 * - Foundation-first approach (10th base strengthening)
 * - Concept clarity focus (deep understanding)
 * - Habit formation (sustainable routines)
 * - 11th syllabus progress
 * - Early advantage strategies
 */

import { FinalSignals } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';
import { JEE11thPsychologyProfile } from './jee11thPsychologyAnalyzer';
import { JEE11thContext } from './jee11thContextBuilder';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface LearningStyle {
  preferredApproach: string;
  cognitiveAlignment: string[];
  explanation: string;
}

export interface StudySchedule {
  dailyStructure: string;
  hoursPerDay: number;
  foundationHours: number; // Time for 10th revision
  eleventhHours: number; // Time for 11th learning
  revisionHours: number;
  subjectDistribution: {
    mathematics: { hours: number; focus: string };
    physics: { hours: number; focus: string };
    chemistry: { hours: number; focus: string };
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
}

export interface FoundationBuildingStrategy {
  approach: string;
  priorityAreas: string[];
  timeAllocation: string;
  methods: string[];
  integrationWith11th: string;
}

export interface EarlyAdvantageStrategy {
  opportunities: string[];
  approach: string;
  timeline: string;
  benefits: string[];
}

export interface JEE11thStudyPattern {
  learningStyle: LearningStyle;
  studySchedule: StudySchedule;
  foundationBuildingStrategy: FoundationBuildingStrategy;
  earlyAdvantageStrategy: EarlyAdvantageStrategy;
  efficiencyTips: string[];
  habitFormationTips: string[];
}

/**
 * Analyze learning style
 */
function analyzeLearningStyle(
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile
): LearningStyle {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  const cognitiveAlignment: string[] = [];
  let preferredApproach = '';
  
  const conceptualClarity = signals_typed.conceptualClarity || 50;
  const criticalThinking = signals_typed.criticalThinkingAbility || 50;
  const foundationStrength = signals_typed.tenthFoundationStrength || 50;
  
  // Determine approach
  if (foundationStrength < 50) {
    preferredApproach = 'Foundation-first: Strengthen 10th base while learning 11th concepts';
    cognitiveAlignment.push('foundation_building', 'concept_clarity');
  } else if (conceptualClarity > 70 && criticalThinking > 70) {
    preferredApproach = 'Concept-deep: Focus on deep understanding and critical thinking';
    cognitiveAlignment.push('conceptual_understanding', 'critical_thinking');
  } else {
    preferredApproach = 'Balanced: Foundation maintenance + 11th learning + concept clarity';
    cognitiveAlignment.push('balanced_learning', 'sustainable_approach');
  }
  
  const explanation = `Based on your signals, you benefit from ${preferredApproach.toLowerCase()}. ` +
    `Your ${cognitiveAlignment.join(' and ')} strengths align with this approach. ` +
    `This strategy helps you build a strong foundation while progressing in 11th.`;
  
  return {
    preferredApproach,
    cognitiveAlignment,
    explanation
  };
}

/**
 * Generate study schedule
 */
function generateStudySchedule(
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext
): StudySchedule {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  
  // Base hours (11th students typically study 4-6 hours/day)
  let hoursPerDay = 5;
  if (signals_typed.dedicationLevel > 70) {
    hoursPerDay = 6;
  } else if (signals_typed.dedicationLevel < 40) {
    hoursPerDay = 4;
  }
  
  // Foundation hours (if foundation is weak)
  let foundationHours = 0;
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    foundationHours = Math.round(hoursPerDay * 0.3); // 30% for foundation
  } else if (context.foundationContext.tenthBaseStrength === 'moderate') {
    foundationHours = Math.round(hoursPerDay * 0.15); // 15% for maintenance
  }
  
  // 11th hours
  const eleventhHours = hoursPerDay - foundationHours - Math.round(hoursPerDay * 0.2); // 20% for revision
  const revisionHours = Math.round(hoursPerDay * 0.2);
  
  // Subject distribution
  const subjectScores = calculateJEESubjectScores(signals);
  const mathScore = subjectScores.Mathematics || 50;
  const physicsScore = subjectScores.Physics || 50;
  const chemistryScore = subjectScores.Chemistry || 50;
  
  const totalSubjectHours = eleventhHours * 0.8; // 80% to subjects
  
  const subjectDistribution = {
    mathematics: {
      hours: Math.round(totalSubjectHours * 0.35),
      focus: mathScore < 50 ? 'Foundation + 11th concepts' : '11th concepts + practice'
    },
    physics: {
      hours: Math.round(totalSubjectHours * 0.35),
      focus: physicsScore < 50 ? 'Foundation + 11th concepts' : '11th concepts + numericals'
    },
    chemistry: {
      hours: Math.round(totalSubjectHours * 0.3),
      focus: chemistryScore < 50 ? 'Foundation + 11th concepts' : '11th concepts + reactions'
    }
  };
  
  // Weekly plan
  const weeklyPlan = {
    monday: `${foundationHours > 0 ? foundationHours + 'h foundation + ' : ''}${eleventhHours}h 11th + ${revisionHours}h revision`,
    tuesday: `${foundationHours > 0 ? foundationHours + 'h foundation + ' : ''}${eleventhHours}h 11th + ${revisionHours}h revision`,
    wednesday: `${foundationHours > 0 ? foundationHours + 'h foundation + ' : ''}${eleventhHours}h 11th + ${revisionHours}h revision`,
    thursday: `${foundationHours > 0 ? foundationHours + 'h foundation + ' : ''}${eleventhHours}h 11th + ${revisionHours}h revision`,
    friday: `${foundationHours > 0 ? foundationHours + 'h foundation + ' : ''}${eleventhHours}h 11th + ${revisionHours}h revision`,
    saturday: 'Mock test or practice test + analysis',
    sunday: 'Full day: Weak subject focus + revision + planning for next week'
  };
  
  return {
    dailyStructure: `Morning: ${foundationHours > 0 ? foundationHours + 'h foundation building. ' : ''}Afternoon: ${eleventhHours}h 11th learning. Evening: ${revisionHours}h revision + planning.`,
    hoursPerDay,
    foundationHours,
    eleventhHours,
    revisionHours,
    subjectDistribution,
    weeklyPlan
  };
}

/**
 * Generate foundation building strategy
 */
function generateFoundationBuildingStrategy(
  context: JEE11thContext,
  psychology: JEE11thPsychologyProfile
): FoundationBuildingStrategy {
  const approach = context.foundationContext.buildingStrategy;
  const priorityAreas = context.foundationContext.priorityAreas;
  
  // Time allocation
  const timeAllocation = context.foundationContext.tenthBaseStrength === 'weak'
    ? '30% of daily study time'
    : context.foundationContext.tenthBaseStrength === 'moderate'
    ? '15% of daily study time'
    : '10% for maintenance';
  
  // Methods
  const methods: string[] = [];
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    methods.push('Dedicated 10th revision sessions');
    methods.push('Solve 10th-level problems');
    methods.push('Review 10th concepts before learning related 11th topics');
  } else {
    methods.push('Quick revision of 10th concepts');
    methods.push('Connect 10th concepts with 11th learning');
  }
  
  // Integration with 11th
  const integrationWith11th = 'Use 10th foundation to understand 11th concepts better. When learning new 11th topics, revise related 10th concepts first.';
  
  return {
    approach,
    priorityAreas,
    timeAllocation,
    methods,
    integrationWith11th
  };
}

/**
 * Generate early advantage strategy
 */
function generateEarlyAdvantageStrategy(
  context: JEE11thContext,
  psychology: JEE11thPsychologyProfile
): EarlyAdvantageStrategy {
  const opportunities = context.earlyAdvantageContext.strategies;
  const approach = context.earlyAdvantageContext.advancementOpportunity === 'high'
    ? 'Start 12th syllabus early after completing 11th'
    : 'Complete 11th thoroughly first, then plan advancement';
  const timeline = context.earlyAdvantageContext.timeline;
  const benefits = context.earlyAdvantageContext.benefits;
  
  return {
    opportunities,
    approach,
    timeline,
    benefits
  };
}

/**
 * Generate efficiency tips
 */
function generateEfficiencyTips(
  signals: FinalSignals,
  context: JEE11thContext
): string[] {
  const tips: string[] = [];
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  
  // Foundation tips
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    tips.push('Prioritize foundation building - it\'s the base for everything');
    tips.push('Connect 10th concepts with 11th learning');
  }
  
  // Concept clarity tips
  if (signals_typed.conceptualClarity < 60) {
    tips.push('Focus on understanding concepts deeply, not just memorizing');
    tips.push('Ask "why" and "how" questions while learning');
  }
  
  // General tips
  tips.push('Use active recall: Test yourself regularly');
  tips.push('Spaced repetition: Revise concepts at increasing intervals');
  tips.push('Practice problems after learning concepts');
  tips.push('Maintain a study log to track progress');
  
  if (signals_typed.timeEfficiency < 60) {
    tips.push('Use time-blocking: Allocate specific time for each subject');
  }
  
  return tips;
}

/**
 * Generate habit formation tips
 */
function generateHabitFormationTips(
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext
): string[] {
  const tips: string[] = [];
  
  if (psychology.dedicationAssessment.consistency === 'low') {
    tips.push('Start small: Begin with 2-3 hours daily and gradually increase');
    tips.push('Be consistent: Study at the same time every day');
    tips.push('Track your progress: Use a study log or app');
  }
  
  tips.push('Build a routine: Morning study is often most effective');
  tips.push('Take breaks: Use Pomodoro technique (25 min study, 5 min break)');
  tips.push('Reward yourself: Celebrate small achievements');
  tips.push('Stay motivated: Remind yourself of your long-term goals');
  
  if (context.timeContext.advantage === 'high') {
    tips.push('You have time - use it to build sustainable habits, not rush');
  }
  
  return tips;
}

/**
 * Main function: Generate JEE 11th study pattern
 */
export function generateJEE11thStudyPattern(
  finalSignals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext
): JEE11thStudyPattern {
  const learningStyle = analyzeLearningStyle(finalSignals, psychology);
  const studySchedule = generateStudySchedule(finalSignals, psychology, context);
  const foundationBuildingStrategy = generateFoundationBuildingStrategy(context, psychology);
  const earlyAdvantageStrategy = generateEarlyAdvantageStrategy(context, psychology);
  const efficiencyTips = generateEfficiencyTips(finalSignals, context);
  const habitFormationTips = generateHabitFormationTips(psychology, context);
  
  return {
    learningStyle,
    studySchedule,
    foundationBuildingStrategy,
    earlyAdvantageStrategy,
    efficiencyTips,
    habitFormationTips
  };
}


