/**
 * JEE REPEATER STUDY PATTERN ANALYZER
 * 
 * Generates personalized study patterns for JEE repeaters accounting for:
 * - Repeater psychology (confidence building, burnout prevention)
 * - Indian context (coaching classes, 8-10 hour schedules)
 * - Learning style from signals
 * - Problem-solving strategy
 * - Mock test strategy
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';
import { RepeaterPsychologyProfile } from './jeeRepeaterPsychologyAnalyzer';
import { IndianContext } from './jeeRepeaterContextBuilder';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface LearningStyle {
  preferredApproach: string;
  cognitiveAlignment: string[];
  explanation: string;
}

export interface StudySchedule {
  dailyStructure: string;
  hoursPerDay: number;
  coachingClassHours: number;
  selfStudyHours: number;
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
  revisionFrequency: string;
}

export interface ProblemSolvingStrategy {
  dailyTarget: number;
  difficultyProgression: string;
  timePerProblem: string;
  subjectDistribution: {
    mathematics: number;
    physics: number;
    chemistry: number;
  };
  recommendations: string[];
}

export interface MockTestStrategy {
  frequency: string;
  analysisMethod: string;
  improvementTracking: string;
  anxietyManagement: string[];
}

export interface RepeaterStudyPattern {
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
  signals: JEERepeaterSignalBands,
  psychology: RepeaterPsychologyProfile
): LearningStyle {
  const cognitiveAlignment: string[] = [];
  let preferredApproach = '';
  
  // Determine approach based on signals
  if (signals.conceptClarityImprovement > 60 && signals.problemSolvingSpeed < 50) {
    preferredApproach = 'Conceptual revision + gradual problem practice';
    cognitiveAlignment.push('conceptual_understanding', 'deep_learning');
    if (psychology.emotionalState.recoveryLevel === 'fragile') {
      preferredApproach += ' (build confidence through concept clarity first)';
    }
  } else if (signals.problemSolvingSpeed > 60 && signals.revisionEffectiveness > 60) {
    preferredApproach = 'Problem-solving focused with regular revision';
    cognitiveAlignment.push('problem_solving', 'speed_practice', 'revision');
  } else if (signals.chapterPrioritization > 60 && signals.strategyEffectiveness > 60) {
    preferredApproach = 'Strategic chapter-wise deep dive';
    cognitiveAlignment.push('strategic_learning', 'prioritization');
  } else {
    preferredApproach = 'Balanced approach: Concept revision + problem practice + strategic focus';
    cognitiveAlignment.push('balanced_learning', 'adaptive_approach');
  }
  
  // Add psychology-aware elements
  if (psychology.psychologicalBarriers.perfectionism) {
    preferredApproach += ' (focus on progress over perfection)';
  }
  if (psychology.psychologicalBarriers.procrastination) {
    preferredApproach += ' (start with easier topics to build momentum)';
  }
  
  const explanation = `Based on your signals, you benefit from ${preferredApproach.toLowerCase()}. ` +
    `Your ${cognitiveAlignment.join(' and ')} strengths align with this approach. ` +
    (psychology.emotionalState.recoveryLevel === 'fragile' 
      ? 'We\'ll start with confidence-building activities before moving to challenging topics.'
      : 'You can handle a more intensive approach with proper pacing.');
  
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
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  timeAvailable: number // months until JEE
): StudySchedule {
  const signals_typed = signals.signalBands as any as JEERepeaterSignalBands;
  
  // Base hours (Indian context: 8-10 hours typical for repeaters)
  let baseHours = 8;
  if (signals_typed.timeAllocation > 70) {
    baseHours = 10;
  } else if (signals_typed.timeAllocation > 50) {
    baseHours = 9;
  }
  
  // Account for coaching classes
  const coachingHours = indianContext.coachingClassContext.coachingHours;
  const selfStudyHours = baseHours - coachingHours;
  
  // Calculate subject scores
  const subjectScores = calculateJEESubjectScores(signals);
  const mathScore = subjectScores.Mathematics || 50;
  const physicsScore = subjectScores.Physics || 50;
  const chemistryScore = subjectScores.Chemistry || 50;
  
  // Identify weak subject
  const weakSubject = mathScore < physicsScore && mathScore < chemistryScore ? 'Mathematics' :
                     physicsScore < chemistryScore ? 'Physics' : 'Chemistry';
  const strongSubject = mathScore > physicsScore && mathScore > chemistryScore ? 'Mathematics' :
                       physicsScore > chemistryScore ? 'Physics' : 'Chemistry';
  
  // Subject distribution (70% to subjects, 30% to revision)
  const totalSubjectHours = selfStudyHours * 0.7;
  const revisionHours = selfStudyHours * 0.3;
  
  // More time to weak subject, but maintain strong subjects
  const subjectDistribution = {
    mathematics: {
      hours: weakSubject === 'Mathematics' ? totalSubjectHours * 0.4 : 
             strongSubject === 'Mathematics' ? totalSubjectHours * 0.35 : totalSubjectHours * 0.3,
      priority: weakSubject === 'Mathematics' ? 'high' as const : 
                strongSubject === 'Mathematics' ? 'medium' as const : 'medium' as const,
      focus: weakSubject === 'Mathematics' ? 'Foundation building + problem practice (confidence building)' :
             strongSubject === 'Mathematics' ? 'Maintain strength + speed practice' : 'Quick revision + maintain'
    },
    physics: {
      hours: weakSubject === 'Physics' ? totalSubjectHours * 0.4 :
             strongSubject === 'Physics' ? totalSubjectHours * 0.35 : totalSubjectHours * 0.3,
      priority: weakSubject === 'Physics' ? 'high' as const :
                strongSubject === 'Physics' ? 'medium' as const : 'medium' as const,
      focus: weakSubject === 'Physics' ? 'Concept clarity + numerical practice (build confidence)' :
             strongSubject === 'Physics' ? 'Maintain strength + time management' : 'Quick revision + maintain'
    },
    chemistry: {
      hours: weakSubject === 'Chemistry' ? totalSubjectHours * 0.4 :
             strongSubject === 'Chemistry' ? totalSubjectHours * 0.35 : totalSubjectHours * 0.3,
      priority: weakSubject === 'Chemistry' ? 'high' as const :
                strongSubject === 'Chemistry' ? 'medium' as const : 'medium' as const,
      focus: weakSubject === 'Chemistry' ? 'Organic reactions + concept revision (systematic approach)' :
             strongSubject === 'Chemistry' ? 'Maintain strength + formula practice' : 'Quick revision + maintain'
    }
  };
  
  // Weekly plan (Indian context: Sunday is full study day, Saturday half day)
  const weeklyPlan = {
    monday: coachingHours > 0 
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.mathematics.hours)}h Math + ${Math.round(subjectDistribution.physics.hours)}h Physics`
      : `${Math.round(subjectDistribution.mathematics.hours)}h Math + ${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(revisionHours)}h revision`,
    tuesday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(subjectDistribution.mathematics.hours)}h Math`
      : `${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(subjectDistribution.mathematics.hours)}h Math + ${Math.round(revisionHours)}h revision`,
    wednesday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry`
      : `${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(revisionHours)}h revision`,
    thursday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.mathematics.hours)}h Math + ${Math.round(subjectDistribution.physics.hours)}h Physics`
      : `${Math.round(subjectDistribution.mathematics.hours)}h Math + ${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(revisionHours)}h revision`,
    friday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(subjectDistribution.mathematics.hours)}h Math`
      : `${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(subjectDistribution.mathematics.hours)}h Math + ${Math.round(revisionHours)}h revision`,
    saturday: 'Half day: Mock test (if scheduled) OR Weak subject focus + revision',
    sunday: 'Full day: Mock test + detailed analysis + weak topic revision + planning for next week'
  };
  
  // Revision frequency based on psychology
  let revisionFrequency = '';
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    revisionFrequency = 'Daily 30min revision (build confidence through quick wins)';
  } else if (psychology.emotionalState.recoveryLevel === 'recovering') {
    revisionFrequency = 'Daily 45min revision (maintain momentum, build confidence)';
  } else {
    revisionFrequency = 'Daily 1h revision (maintain strong topics, reinforce weak topics)';
  }
  
  return {
    dailyStructure: coachingHours > 0
      ? `Morning: ${coachingHours}h coaching class. Afternoon: ${Math.round(selfStudyHours)}h self-study (subjects + revision). Evening: Problem practice + quick revision.`
      : `Morning: ${Math.round(selfStudyHours * 0.6)}h focused study. Afternoon: ${Math.round(selfStudyHours * 0.4)}h practice + revision. Evening: Quick revision + planning.`,
    hoursPerDay: baseHours,
    coachingClassHours: coachingHours,
    selfStudyHours: selfStudyHours,
    revisionHours: revisionHours,
    subjectDistribution,
    weeklyPlan,
    revisionFrequency
  };
}

/**
 * Generate problem-solving strategy
 */
function generateProblemSolvingStrategy(
  signals: JEERepeaterSignalBands,
  psychology: RepeaterPsychologyProfile
): ProblemSolvingStrategy {
  // Current problem count (infer from practice intensity)
  const currentProblemCount = Math.round((signals.practiceIntensity / 100) * 50); // 0-50 problems
  const targetProblemCount = Math.max(50, currentProblemCount + 20); // Aim for at least 50, increase by 20
  
  // Difficulty progression
  let difficultyProgression = '';
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    difficultyProgression = 'Start with easy-medium mix (build confidence), gradually increase to medium-hard';
  } else if (signals.problemSolvingSpeed < 50) {
    difficultyProgression = 'Start with medium problems (build speed), then move to hard (build accuracy)';
  } else {
    difficultyProgression = 'Focus on medium-hard mix (maintain speed, improve accuracy)';
  }
  
  // Time per problem (JEE Main: 2 minutes per question)
  let timePerProblem = '';
  if (signals.problemSolvingSpeed < 50) {
    timePerProblem = 'Aim for 3-4 minutes per problem initially, gradually reduce to 2-3 minutes';
  } else {
    timePerProblem = 'Maintain 2-3 minutes per problem (speed + accuracy balance)';
  }
  
  // Subject distribution (Math: 40%, Physics: 35%, Chemistry: 25% - typical JEE weightage)
  const subjectDistribution = {
    mathematics: Math.round(targetProblemCount * 0.4),
    physics: Math.round(targetProblemCount * 0.35),
    chemistry: Math.round(targetProblemCount * 0.25)
  };
  
  // Recommendations
  const recommendations: string[] = [
    'Solve problems in 2-3 hour focused blocks',
    'Time yourself for each problem (JEE Main: 2 min/question)',
    'Analyze mistakes immediately after solving',
    'Maintain a problem-solving log (track mistakes, time taken)',
    'Focus on previous year JEE Main questions',
    'Practice chapter-wise first, then mixed problems'
  ];
  
  // Psychology-aware recommendations
  if (psychology.psychologicalBarriers.perfectionism) {
    recommendations.push('Accept that mistakes are part of learning - don\'t over-analyze');
  }
  if (psychology.psychologicalBarriers.procrastination) {
    recommendations.push('Start with easier problems to build momentum, then tackle difficult ones');
  }
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    recommendations.push('Focus on accuracy first, speed will come with practice');
  }
  
  return {
    dailyTarget: targetProblemCount,
    difficultyProgression,
    timePerProblem,
    subjectDistribution,
    recommendations
  };
}

/**
 * Generate mock test strategy
 */
function generateMockTestStrategy(
  signals: JEERepeaterSignalBands,
  psychology: RepeaterPsychologyProfile
): MockTestStrategy {
  // Frequency
  let frequency = '';
  if (signals.mockTestRegularity > 70) {
    frequency = 'Weekly (maintain this frequency)';
  } else if (signals.mockTestRegularity > 50) {
    frequency = 'Bi-weekly (increase to weekly if possible)';
  } else {
    frequency = 'Start with bi-weekly, gradually increase to weekly';
  }
  
  // Analysis method
  const analysisMethod = 'After each mock: (1) Analyze all mistakes (conceptual/calculation/careless), (2) Identify weak chapters, (3) Note time management issues, (4) Create action plan for next week';
  
  // Improvement tracking
  const improvementTracking = 'Track: Score trend, rank trend, subject-wise performance, chapter-wise mistakes, time management improvement';
  
  // Anxiety management
  const anxietyManagement: string[] = [];
  if (psychology.emotionalState.anxietyTriggers.includes('mock_tests')) {
    anxietyManagement.push('Remember: Mock tests are practice, not final exams');
    anxietyManagement.push('Focus on learning from mistakes, not just the score');
    anxietyManagement.push('Take deep breaths before starting');
    anxietyManagement.push('Treat each mock as a learning opportunity');
  }
  if (signals.scoreStability < 50) {
    anxietyManagement.push('Score fluctuations are normal - focus on overall trend');
  }
  if (psychology.psychologicalBarriers.selfDoubt) {
    anxietyManagement.push('Low mock scores don\'t define your final performance');
    anxietyManagement.push('Use mocks to identify gaps, not to judge yourself');
  }
  
  return {
    frequency,
    analysisMethod,
    improvementTracking,
    anxietyManagement
  };
}

/**
 * Generate efficiency tips
 */
function generateEfficiencyTips(
  signals: JEERepeaterSignalBands,
  indianContext: IndianContext
): string[] {
  const tips: string[] = [];
  
  // Time management
  if (signals.timeAllocation < 50) {
    tips.push('Use time-blocking: Allocate specific hours for each subject');
    tips.push('Avoid multitasking - focus on one subject at a time');
  }
  
  // Revision
  if (signals.revisionEffectiveness < 50) {
    tips.push('Use spaced repetition: Revise topics at increasing intervals (1 day, 3 days, 1 week)');
    tips.push('Create summary notes for quick revision');
  }
  
  // Problem solving
  if (signals.problemSolvingSpeed < 50) {
    tips.push('Practice time-bound problem solving (set timer for each problem)');
    tips.push('Focus on problem-solving techniques, not just solving');
  }
  
  // Coaching context
  if (indianContext.coachingClassContext.hasCoaching) {
    tips.push('Balance coaching classes with self-study - don\'t rely only on coaching');
    tips.push('Revise coaching class topics the same day');
    tips.push('Solve coaching class problems independently before checking solutions');
  }
  
  // General
  tips.push('Use Pomodoro technique: 25 min study + 5 min break');
  tips.push('Take regular breaks to avoid burnout');
  tips.push('Maintain a study log to track progress');
  
  return tips;
}

/**
 * Generate burnout prevention tips
 */
function generateBurnoutPreventionTips(psychology: RepeaterPsychologyProfile): string[] {
  const tips: string[] = [];
  
  if (psychology.psychologicalBarriers.burnoutRisk) {
    tips.push('Take one day off per week (complete rest, no study)');
    tips.push('Maintain 7-8 hours of sleep daily');
    tips.push('Include light physical activity (walking, stretching)');
    tips.push('Stay connected with friends/family (social support)');
    tips.push('Avoid studying 12+ hours continuously - quality over quantity');
  }
  
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    tips.push('Start with shorter study sessions, gradually increase');
    tips.push('Celebrate small wins to maintain motivation');
    tips.push('Don\'t compare daily progress - focus on weekly trends');
  }
  
  tips.push('Listen to your body - if exhausted, take a break');
  tips.push('Maintain hobbies or interests outside of JEE prep');
  tips.push('Practice mindfulness or meditation for stress management');
  
  return tips;
}

/**
 * Main function: Generate repeater study pattern
 */
export function generateRepeaterStudyPattern(
  finalSignals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  indianContext: IndianContext,
  timeAvailable: number = 6 // months until JEE
): RepeaterStudyPattern {
  const signals_typed = finalSignals.signalBands as any as JEERepeaterSignalBands;
  
  const learningStyle = analyzeLearningStyle(signals_typed, psychology);
  const studySchedule = generateStudySchedule(finalSignals, psychology, indianContext, timeAvailable);
  const problemSolvingStrategy = generateProblemSolvingStrategy(signals_typed, psychology);
  const mockTestStrategy = generateMockTestStrategy(signals_typed, psychology);
  const efficiencyTips = generateEfficiencyTips(signals_typed, indianContext);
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


