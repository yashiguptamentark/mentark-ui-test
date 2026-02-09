/**
 * NEET 11TH STUDY PATTERN ANALYZER
 * 
 * Generates personalized study patterns for NEET 11th students accounting for:
 * - Foundation-first approach (10th base strengthening)
 * - Concept clarity focus (deep understanding)
 * - Habit formation (sustainable routines)
 * - 11th syllabus progress
 * - Early advantage strategies
 */

import { FinalSignals } from '../types/signals';
import { Class11thSignalBands } from './neet11thSignalEngine';
import { NEET11thPsychologyProfile } from './neet11thPsychologyAnalyzer';
import { NEET11thContext } from './neet11thContextBuilder';
import { calculateNEETSubjectScores } from './subjectScoreCalculator';

export interface NEETLearningStyle {
  preferredApproach: string;
  cognitiveAlignment: string[];
  explanation: string;
}

export interface NEETStudySchedule {
  dailyStructure: string;
  hoursPerDay: number;
  foundationHours: number; // Time for 10th revision
  eleventhHours: number; // Time for 11th learning
  revisionHours: number;
  subjectDistribution: {
    biology: { hours: number; focus: string };
    chemistry: { hours: number; focus: string };
    physics: { hours: number; focus: string };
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

export interface NEETFoundationBuildingStrategy {
  approach: string;
  priorityAreas: string[];
  timeAllocation: string;
  methods: string[];
  integrationWith11th: string;
}

export interface NEETEarlyAdvantageStrategy {
  opportunities: string[];
  approach: string;
  timeline: string;
  benefits: string[];
}

export interface NEET11thStudyPattern {
  learningStyle: NEETLearningStyle;
  studySchedule: NEETStudySchedule;
  foundationBuildingStrategy: NEETFoundationBuildingStrategy;
  earlyAdvantageStrategy: NEETEarlyAdvantageStrategy;
  efficiencyTips: string[];
  habitFormationTips: string[];
}

/**
 * Analyze learning style
 */
function analyzeLearningStyle(
  signals: FinalSignals,
  psychology: NEET11thPsychologyProfile
): NEETLearningStyle {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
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
 * Generate study schedule (NEET: Biology-heavy, 4-6 hours/day for 11th)
 */
function generateStudySchedule(
  signals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext
): NEETStudySchedule {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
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
  
  // Subject distribution (NEET: Biology 50%, Chemistry 25%, Physics 25%)
  const subjectScores = calculateNEETSubjectScores(signals);
  const biologyScore = subjectScores.Biology || 50;
  const chemistryScore = subjectScores.Chemistry || 50;
  const physicsScore = subjectScores.Physics || 50;
  
  const totalSubjectHours = eleventhHours * 0.8; // 80% to subjects
  
  // Biology gets more time (50% of subject hours for NEET)
  const subjectDistribution = {
    biology: {
      hours: Math.round(totalSubjectHours * 0.5),
      focus: biologyScore < 50 ? 'Foundation + 11th concepts (NCERT-first)' : '11th concepts + NCERT practice'
    },
    chemistry: {
      hours: Math.round(totalSubjectHours * 0.25),
      focus: chemistryScore < 50 ? 'Foundation + 11th concepts' : '11th concepts + reactions'
    },
    physics: {
      hours: Math.round(totalSubjectHours * 0.25),
      focus: physicsScore < 50 ? 'Foundation + 11th concepts' : '11th concepts + numericals'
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
  context: NEET11thContext,
  psychology: NEET11thPsychologyProfile
): NEETFoundationBuildingStrategy {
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
  methods.push('Review 10th NCERT textbooks');
  methods.push('Solve 10th-level problems');
  methods.push('Connect 10th concepts with 11th learning');
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    methods.push('Dedicated daily revision sessions');
    methods.push('Fill gaps chapter by chapter');
  }
  
  // Integration with 11th
  const integrationWith11th = 'When learning 11th concepts, revise related 10th topics. For example, learning 11th Biology chapters requires 10th Biology foundation. This integrated approach strengthens both.';
  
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
  context: NEET11thContext,
  psychology: NEET11thPsychologyProfile
): NEETEarlyAdvantageStrategy {
  const opportunities = context.earlyAdvantageContext.strategies;
  const approach = context.earlyAdvantageContext.timeline;
  
  // Benefits
  const benefits = context.earlyAdvantageContext.benefits;
  
  return {
    opportunities,
    approach,
    timeline: context.earlyAdvantageContext.timeline,
    benefits
  };
}

/**
 * Generate efficiency tips
 */
function generateEfficiencyTips(
  signals: FinalSignals,
  context: NEET11thContext
): string[] {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  const tips: string[] = [];
  
  // Time management
  if (signals_typed.timeEfficiency < 50) {
    tips.push('Use time-blocking: Allocate specific hours for foundation, 11th, and revision');
    tips.push('Avoid multitasking - focus on one subject at a time');
  }
  
  // Foundation tips
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    tips.push('Prioritize foundation building in first few months');
    tips.push('Integrate 10th revision with 11th learning');
  }
  
  // Study methods
  tips.push('Use NCERT textbooks as primary resource (especially for Biology)');
  tips.push('Make summary notes for quick revision');
  tips.push('Practice active recall instead of passive reading');
  tips.push('Solve problems regularly to test understanding');
  
  // General
  tips.push('Use Pomodoro technique: 25 min study + 5 min break');
  tips.push('Take regular breaks to avoid burnout');
  tips.push('Maintain a study log to track progress');
  
  return tips;
}

/**
 * Generate habit formation tips
 */
function generateHabitFormationTips(psychology: NEET11thPsychologyProfile): string[] {
  const tips: string[] = [];
  
  if (psychology.dedicationAssessment.consistency === 'low') {
    tips.push('Start small: Begin with 2-3 hours/day, gradually increase to 4-6 hours');
    tips.push('Be consistent: Study at the same time every day');
    tips.push('Track progress: Use a study log or app to track daily study');
  }
  
  tips.push('Build morning routine: Start with foundation/revision in the morning');
  tips.push('Create study environment: Dedicated study space free from distractions');
  tips.push('Set daily goals: Small, achievable goals each day');
  tips.push('Celebrate milestones: Reward yourself for consistent study');
  tips.push('Find study buddy: Partner with friends for accountability');
  
  return tips;
}

/**
 * Main function: Generate NEET 11th study pattern
 */
export function generateNEET11thStudyPattern(
  finalSignals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext
): NEET11thStudyPattern {
  const learningStyle = analyzeLearningStyle(finalSignals, psychology);
  const studySchedule = generateStudySchedule(finalSignals, psychology, context);
  const foundationBuildingStrategy = generateFoundationBuildingStrategy(context, psychology);
  const earlyAdvantageStrategy = generateEarlyAdvantageStrategy(context, psychology);
  const efficiencyTips = generateEfficiencyTips(finalSignals, context);
  const habitFormationTips = generateHabitFormationTips(psychology);
  
  return {
    learningStyle,
    studySchedule,
    foundationBuildingStrategy,
    earlyAdvantageStrategy,
    efficiencyTips,
    habitFormationTips
  };
}


