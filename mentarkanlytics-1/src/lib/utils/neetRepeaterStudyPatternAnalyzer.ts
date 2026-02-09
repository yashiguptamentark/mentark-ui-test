/**
 * NEET REPEATER STUDY PATTERN ANALYZER
 * 
 * Generates personalized study patterns for NEET repeaters accounting for:
 * - Repeater psychology (confidence building, burnout prevention)
 * - Indian context (coaching classes, 8-10 hour schedules)
 * - Learning style from signals
 * - Question-solving strategy (NEET: 180 questions, 720 marks)
 * - Mock test strategy
 */

import { FinalSignals } from '../types/signals';
import { RepeaterSignalBands } from './neetRepeaterSignalEngine';
import { NEETRepeaterPsychologyProfile } from './neetRepeaterPsychologyAnalyzer';
import { NEETRepeaterContext } from './neetRepeaterContextBuilder';
import { calculateNEETSubjectScores } from './subjectScoreCalculator';

export interface NEETLearningStyle {
  preferredApproach: string;
  cognitiveAlignment: string[];
  explanation: string;
}

export interface NEETStudySchedule {
  dailyStructure: string;
  hoursPerDay: number;
  coachingClassHours: number;
  selfStudyHours: number;
  revisionHours: number;
  subjectDistribution: {
    biology: { hours: number; priority: 'high' | 'medium' | 'low'; focus: string };
    chemistry: { hours: number; priority: 'high' | 'medium' | 'low'; focus: string };
    physics: { hours: number; priority: 'high' | 'medium' | 'low'; focus: string };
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

export interface NEETProblemSolvingStrategy {
  dailyTarget: number; // NEET: 180 questions, typically 100-150 practice questions/day
  difficultyProgression: string;
  timePerProblem: string; // NEET: ~48 seconds per question
  subjectDistribution: {
    biology: number; // 90 marks
    chemistry: number; // 45 marks
    physics: number; // 45 marks
  };
  recommendations: string[];
}

export interface NEETMockTestStrategy {
  frequency: string;
  analysisMethod: string;
  improvementTracking: string;
  anxietyManagement: string[];
}

export interface NEETRepeaterStudyPattern {
  learningStyle: NEETLearningStyle;
  studySchedule: NEETStudySchedule;
  problemSolvingStrategy: NEETProblemSolvingStrategy;
  mockTestStrategy: NEETMockTestStrategy;
  efficiencyTips: string[];
  burnoutPrevention: string[];
}

/**
 * Analyze learning style
 */
function analyzeLearningStyle(
  signals: RepeaterSignalBands,
  psychology: NEETRepeaterPsychologyProfile
): NEETLearningStyle {
  const cognitiveAlignment: string[] = [];
  let preferredApproach = '';
  
  if (signals.conceptClarityImprovement > 60 && signals.practiceIntensity < 50) {
    preferredApproach = 'Conceptual revision + gradual question practice';
    cognitiveAlignment.push('conceptual_understanding', 'deep_learning');
    if (psychology.emotionalState.recoveryLevel === 'fragile') {
      preferredApproach += ' (build confidence through concept clarity first)';
    }
  } else if (signals.practiceIntensity > 60 && signals.revisionEffectiveness > 60) {
    preferredApproach = 'Question-solving focused with regular revision';
    cognitiveAlignment.push('question_solving', 'practice_intensity', 'revision');
  } else if (signals.chapterPrioritization > 60 && signals.strategyEffectiveness > 60) {
    preferredApproach = 'Strategic chapter-wise deep dive';
    cognitiveAlignment.push('strategic_learning', 'prioritization');
  } else {
    preferredApproach = 'Balanced approach: Concept revision + question practice + strategic focus';
    cognitiveAlignment.push('balanced_learning', 'adaptive_approach');
  }
  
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
  psychology: NEETRepeaterPsychologyProfile,
  indianContext: NEETRepeaterContext,
  timeAvailable: number = 10 // months until NEET
): NEETStudySchedule {
  const signals_typed = signals.signalBands as any as RepeaterSignalBands;
  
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
  const subjectScores = calculateNEETSubjectScores(signals);
  const biologyScore = subjectScores.Biology || 50;
  const chemistryScore = subjectScores.Chemistry || 50;
  const physicsScore = subjectScores.Physics || 50;
  
  // Identify weak subject
  const weakSubject = biologyScore < chemistryScore && biologyScore < physicsScore ? 'biology' :
                     chemistryScore < physicsScore ? 'chemistry' : 'physics';
  const strongSubject = biologyScore > chemistryScore && biologyScore > physicsScore ? 'biology' :
                       chemistryScore > physicsScore ? 'chemistry' : 'physics';
  
  // Subject distribution (NEET: Biology 90 marks, Chemistry 45, Physics 45)
  // Allocate: Biology 50%, Chemistry 25%, Physics 25%
  const totalSubjectHours = selfStudyHours * 0.7;
  const revisionHours = selfStudyHours * 0.3;
  
  const subjectDistribution = {
    biology: {
      hours: weakSubject === 'biology' ? totalSubjectHours * 0.55 : 
             strongSubject === 'biology' ? totalSubjectHours * 0.45 : totalSubjectHours * 0.5,
      priority: weakSubject === 'biology' ? 'high' as const : 
                strongSubject === 'biology' ? 'medium' as const : 'high' as const,
      focus: weakSubject === 'biology' ? 'NCERT revision + question practice (confidence building)' :
             strongSubject === 'biology' ? 'Maintain strength + advanced questions' : 'NCERT revision + maintain'
    },
    chemistry: {
      hours: weakSubject === 'chemistry' ? totalSubjectHours * 0.3 :
             strongSubject === 'chemistry' ? totalSubjectHours * 0.25 : totalSubjectHours * 0.25,
      priority: weakSubject === 'chemistry' ? 'high' as const :
                strongSubject === 'chemistry' ? 'medium' as const : 'medium' as const,
      focus: weakSubject === 'chemistry' ? 'Organic reactions + concept revision (systematic approach)' :
             strongSubject === 'chemistry' ? 'Maintain strength + formula practice' : 'Quick revision + maintain'
    },
    physics: {
      hours: weakSubject === 'physics' ? totalSubjectHours * 0.3 :
             strongSubject === 'physics' ? totalSubjectHours * 0.25 : totalSubjectHours * 0.25,
      priority: weakSubject === 'physics' ? 'high' as const :
                strongSubject === 'physics' ? 'medium' as const : 'medium' as const,
      focus: weakSubject === 'physics' ? 'Concept clarity + numerical practice (build confidence)' :
             strongSubject === 'physics' ? 'Maintain strength + time management' : 'Quick revision + maintain'
    }
  };
  
  // Weekly plan (Indian context: Sunday is full study day, Saturday half day)
  const weeklyPlan = {
    monday: coachingHours > 0 
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.biology.hours)}h Biology + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry`
      : `${Math.round(subjectDistribution.biology.hours)}h Biology + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(revisionHours)}h revision`,
    tuesday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(subjectDistribution.biology.hours)}h Biology`
      : `${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(subjectDistribution.biology.hours)}h Biology + ${Math.round(revisionHours)}h revision`,
    wednesday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(subjectDistribution.physics.hours)}h Physics`
      : `${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(revisionHours)}h revision`,
    thursday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.biology.hours)}h Biology + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry`
      : `${Math.round(subjectDistribution.biology.hours)}h Biology + ${Math.round(subjectDistribution.chemistry.hours)}h Chemistry + ${Math.round(revisionHours)}h revision`,
    friday: coachingHours > 0
      ? `${coachingHours}h coaching + ${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(subjectDistribution.biology.hours)}h Biology`
      : `${Math.round(subjectDistribution.physics.hours)}h Physics + ${Math.round(subjectDistribution.biology.hours)}h Biology + ${Math.round(revisionHours)}h revision`,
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
      ? `Morning: ${coachingHours}h coaching class. Afternoon: ${Math.round(selfStudyHours)}h self-study (subjects + revision). Evening: Question practice + quick revision.`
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
  signals: RepeaterSignalBands,
  psychology: NEETRepeaterPsychologyProfile
): NEETProblemSolvingStrategy {
  // Current question count (infer from practice intensity)
  // NEET: 180 questions, typically 100-150 practice questions/day
  const currentQuestionCount = Math.round((signals.practiceIntensity / 100) * 120); // 0-120 questions
  const targetQuestionCount = Math.max(100, currentQuestionCount + 30); // Aim for at least 100, increase by 30
  
  // Difficulty progression
  let difficultyProgression = '';
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    difficultyProgression = 'Start with easy-medium mix (build confidence), gradually increase to medium-hard';
  } else if (signals.revisionEffectiveness < 50) {
    difficultyProgression = 'Start with medium questions (build speed), then move to hard (build accuracy)';
  } else {
    difficultyProgression = 'Focus on medium-hard mix (maintain speed, improve accuracy)';
  }
  
  // Time per problem (NEET: 48 seconds per question = 180 questions in 180 minutes)
  let timePerProblem = '';
  if (signals.revisionEffectiveness < 50) {
    timePerProblem = 'Aim for 60-75 seconds per question initially, gradually reduce to 45-50 seconds';
  } else {
    timePerProblem = 'Maintain 45-50 seconds per question (speed + accuracy balance)';
  }
  
  // Subject distribution (NEET: Biology 90 marks, Chemistry 45, Physics 45)
  // Biology: 50%, Chemistry: 25%, Physics: 25%
  const subjectDistribution = {
    biology: Math.round(targetQuestionCount * 0.5),
    chemistry: Math.round(targetQuestionCount * 0.25),
    physics: Math.round(targetQuestionCount * 0.25)
  };
  
  // Recommendations
  const recommendations: string[] = [
    'Solve questions in 2-3 hour focused blocks',
    'Time yourself for each question (NEET: 48 sec/question)',
    'Analyze mistakes immediately after solving',
    'Maintain a question-solving log (track mistakes, time taken)',
    'Focus on previous year NEET questions',
    'Practice chapter-wise first, then mixed questions'
  ];
  
  // Psychology-aware recommendations
  if (psychology.psychologicalBarriers.perfectionism) {
    recommendations.push('Accept that mistakes are part of learning - don\'t over-analyze');
  }
  if (psychology.psychologicalBarriers.procrastination) {
    recommendations.push('Start with easier questions to build momentum, then tackle difficult ones');
  }
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    recommendations.push('Focus on accuracy first, speed will come with practice');
  }
  
  return {
    dailyTarget: targetQuestionCount,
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
  signals: RepeaterSignalBands,
  psychology: NEETRepeaterPsychologyProfile
): NEETMockTestStrategy {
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
  signals: RepeaterSignalBands,
  indianContext: NEETRepeaterContext
): string[] {
  const tips: string[] = [];
  
  if (signals.timeAllocation < 50) {
    tips.push('Use time-blocking: Allocate specific hours for each subject');
    tips.push('Avoid multitasking - focus on one subject at a time');
  }
  
  if (signals.revisionEffectiveness < 50) {
    tips.push('Use spaced repetition: Revise topics at increasing intervals (1 day, 3 days, 1 week)');
    tips.push('Create summary notes for quick revision');
  }
  
  if (signals.practiceIntensity < 50) {
    tips.push('Practice time-bound question solving (set timer for each question)');
    tips.push('Focus on question-solving techniques, not just solving');
  }
  
  if (indianContext.coachingClassContext.hasCoaching) {
    tips.push('Balance coaching classes with self-study - don\'t rely only on coaching');
    tips.push('Revise coaching class topics the same day');
    tips.push('Solve coaching class questions independently before checking solutions');
  }
  
  tips.push('Use Pomodoro technique: 25 min study + 5 min break');
  tips.push('Take regular breaks to avoid burnout');
  tips.push('Maintain a study log to track progress');
  
  return tips;
}

/**
 * Generate burnout prevention tips
 */
function generateBurnoutPreventionTips(psychology: NEETRepeaterPsychologyProfile): string[] {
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
  tips.push('Maintain hobbies or interests outside of NEET prep');
  tips.push('Practice mindfulness or meditation for stress management');
  
  return tips;
}

/**
 * Main function: Generate NEET repeater study pattern
 */
export function generateNEETRepeaterStudyPattern(
  finalSignals: FinalSignals,
  psychology: NEETRepeaterPsychologyProfile,
  indianContext: NEETRepeaterContext,
  timeAvailable: number = 10 // months until NEET
): NEETRepeaterStudyPattern {
  const signals_typed = finalSignals.signalBands as any as RepeaterSignalBands;
  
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


