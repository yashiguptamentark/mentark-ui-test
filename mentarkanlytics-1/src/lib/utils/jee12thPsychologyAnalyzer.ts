/**
 * JEE 12TH PSYCHOLOGY ANALYZER
 * 
 * Analyzes emotional state, psychological barriers, and support needs for JEE 12th students.
 * Understands Indian context, age-specific psychology (17-18 years), and 12th-specific challenges:
 * - Balancing board exams and JEE preparation
 * - First attempt pressure (no failure baggage, but high expectations)
 * - Time management stress
 * - Career clarity needs
 * - Parental and peer pressure
 */

import { FinalSignals, TagExtraction } from '../types/signals';

export interface EmotionalState {
  stressLevel: 'low' | 'moderate' | 'high';
  confidenceLevel: 'low' | 'moderate' | 'high';
  motivationLevel: 'low' | 'moderate' | 'high';
  clarityLevel: 'low' | 'moderate' | 'high'; // Career/study clarity
  anxietyTriggers: string[];
}

export interface PsychologicalBarriers {
  timeManagementStress: boolean;
  boardJEEBalanceConfusion: boolean;
  careerClarityLack: boolean;
  perfectionism: boolean;
  procrastination: boolean;
  burnoutRisk: boolean;
  peerComparison: boolean;
}

export interface Strengths {
  academicFoundation: number; // 0-100
  timeManagement: number;
  selfAwareness: number;
  adaptability: number;
  determination: number;
}

export interface SupportNeeds {
  strategic: string[]; // Study planning, time management
  emotional: string[]; // Stress management, motivation
  practical: string[]; // Board-JEE balance, mock test strategy
  clarity: string[]; // Career guidance, branch selection
}

export interface JEE12thPsychologyProfile {
  emotionalState: EmotionalState;
  psychologicalBarriers: PsychologicalBarriers;
  strengths: Strengths;
  supportNeeds: SupportNeeds;
  encouragementMessage: string;
  indianContextAwareness: {
    boardExamPressure: 'low' | 'moderate' | 'high';
    parentalExpectations: 'low' | 'moderate' | 'high';
    peerComparison: 'low' | 'moderate' | 'high';
    careerClarity: 'low' | 'moderate' | 'high';
  };
}

/**
 * Analyze emotional state for 12th students
 */
function analyzeEmotionalState(signals: FinalSignals, tags: TagExtraction[]): EmotionalState {
  const academic = signals.signalBands.academic || 50;
  const mindset = signals.signalBands.mindset || 50;
  const habits = signals.signalBands.habits || 50;
  const cognitive = signals.signalBands.cognitive || 50;
  
  // Stress level: Based on mindset and habits (time management stress)
  let stressLevel: 'low' | 'moderate' | 'high' = 'moderate';
  if (mindset < 40 || habits < 40) {
    stressLevel = 'high';
  } else if (mindset > 70 && habits > 70) {
    stressLevel = 'low';
  }
  
  // Confidence level: Based on academic strength
  const confidenceLevel = academic < 40 ? 'low' : academic < 70 ? 'moderate' : 'high';
  
  // Motivation level: Based on mindset
  const motivationLevel = mindset < 40 ? 'low' : mindset < 70 ? 'moderate' : 'high';
  
  // Clarity level: Based on cognitive and academic (understanding of what to do)
  const clarityScore = (cognitive + academic) / 2;
  const clarityLevel = clarityScore < 40 ? 'low' : clarityScore < 70 ? 'moderate' : 'high';
  
  // Identify anxiety triggers
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  const anxietyTriggers: string[] = [];
  
  if (habits < 50) {
    anxietyTriggers.push('time_management');
  }
  if (tagStrings.some(t => t.includes('board') || t.includes('jee_balance'))) {
    anxietyTriggers.push('board_jee_balance');
  }
  if (tagStrings.some(t => t.includes('career') || t.includes('branch') || t.includes('clarity'))) {
    anxietyTriggers.push('career_clarity');
  }
  if (tagStrings.some(t => t.includes('mock') || t.includes('test'))) {
    anxietyTriggers.push('mock_tests');
  }
  if (tagStrings.some(t => t.includes('syllabus') || t.includes('coverage'))) {
    anxietyTriggers.push('syllabus_coverage');
  }
  
  return {
    stressLevel,
    confidenceLevel,
    motivationLevel,
    clarityLevel,
    anxietyTriggers
  };
}

/**
 * Identify psychological barriers for 12th students
 */
function identifyBarriers(signals: FinalSignals, tags: TagExtraction[]): PsychologicalBarriers {
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  const habits = signals.signalBands.habits || 50;
  const mindset = signals.signalBands.mindset || 50;
  const academic = signals.signalBands.academic || 50;
  
  // Time management stress
  const timeManagementStress = habits < 50 || tagStrings.some(t => 
    t.includes('time') || t.includes('schedule') || t.includes('balance')
  );
  
  // Board-JEE balance confusion
  const boardJEEBalanceConfusion = tagStrings.some(t => 
    t.includes('board') || t.includes('jee_balance') || t.includes('dual_preparation')
  ) || habits < 50;
  
  // Career clarity lack
  const careerClarityLack = tagStrings.some(t => 
    t.includes('career') || t.includes('branch') || t.includes('clarity') || t.includes('confused')
  ) || academic < 50;
  
  // Perfectionism: High academic but low habits (over-studying, not managing time)
  const perfectionism = academic > 70 && habits < 50;
  
  // Procrastination: Low habits
  const procrastination = habits < 40;
  
  // Burnout risk: High stress + low motivation
  const burnoutRisk = (signals.signalBands.mindset || 50) < 40 && (signals.signalBands.habits || 50) < 40;
  
  // Peer comparison
  const peerComparison = tagStrings.some(t => 
    t.includes('peer') || t.includes('comparison') || t.includes('others')
  );
  
  return {
    timeManagementStress,
    boardJEEBalanceConfusion,
    careerClarityLack,
    perfectionism,
    procrastination,
    burnoutRisk,
    peerComparison
  };
}

/**
 * Assess strengths
 */
function assessStrengths(signals: FinalSignals): Strengths {
  const academic = signals.signalBands.academic || 50;
  const habits = signals.signalBands.habits || 50;
  const cognitive = signals.signalBands.cognitive || 50;
  const mindset = signals.signalBands.mindset || 50;
  
  return {
    academicFoundation: academic,
    timeManagement: habits,
    selfAwareness: Math.round((cognitive + academic) / 2),
    adaptability: Math.round((habits + mindset) / 2),
    determination: mindset
  };
}

/**
 * Assess support needs
 */
function assessSupportNeeds(
  emotionalState: EmotionalState,
  barriers: PsychologicalBarriers,
  signals: FinalSignals
): SupportNeeds {
  const strategic: string[] = [];
  const emotional: string[] = [];
  const practical: string[] = [];
  const clarity: string[] = [];
  
  // Strategic support
  if (barriers.timeManagementStress || barriers.boardJEEBalanceConfusion) {
    strategic.push('time_management');
    strategic.push('board_jee_balance');
    strategic.push('study_schedule_optimization');
  }
  if (signals.signalBands.habits < 50) {
    strategic.push('study_planning');
  }
  
  // Emotional support
  if (emotionalState.stressLevel === 'high') {
    emotional.push('stress_management');
    emotional.push('anxiety_management');
  }
  if (emotionalState.motivationLevel === 'low') {
    emotional.push('motivation_maintenance');
    emotional.push('goal_setting');
  }
  if (barriers.burnoutRisk) {
    emotional.push('burnout_prevention');
  }
  
  // Practical support
  if (barriers.boardJEEBalanceConfusion) {
    practical.push('board_jee_balance_strategy');
    practical.push('syllabus_overlap_optimization');
  }
  if (emotionalState.anxietyTriggers.includes('mock_tests')) {
    practical.push('mock_test_strategy');
  }
  if (signals.signalBands.habits < 50) {
    practical.push('study_techniques');
  }
  
  // Clarity support
  if (barriers.careerClarityLack || emotionalState.clarityLevel === 'low') {
    clarity.push('career_guidance');
    clarity.push('branch_selection_help');
    clarity.push('college_targeting');
  }
  
  return {
    strategic: [...new Set(strategic)],
    emotional: [...new Set(emotional)],
    practical: [...new Set(practical)],
    clarity: [...new Set(clarity)]
  };
}

/**
 * Assess Indian context awareness
 */
function assessIndianContext(signals: FinalSignals, tags: TagExtraction[]): JEE12thPsychologyProfile['indianContextAwareness'] {
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  const mindset = signals.signalBands.mindset || 50;
  const habits = signals.signalBands.habits || 50;
  
  // Board exam pressure: High if stress is high or tags indicate board concerns
  let boardExamPressure: 'low' | 'moderate' | 'high' = 'moderate';
  if (mindset < 40 || tagStrings.some(t => t.includes('board') || t.includes('pressure'))) {
    boardExamPressure = 'high';
  } else if (mindset > 70) {
    boardExamPressure = 'low';
  }
  
  // Parental expectations: Similar to repeater but less intense (first attempt)
  let parentalExpectations: 'low' | 'moderate' | 'high' = 'moderate';
  if (mindset < 40 || tagStrings.some(t => t.includes('parent') || t.includes('expectation'))) {
    parentalExpectations = 'high';
  } else if (mindset > 70) {
    parentalExpectations = 'low';
  }
  
  // Peer comparison: Common in 12th
  let peerComparison: 'low' | 'moderate' | 'high' = 'moderate';
  if (tagStrings.some(t => t.includes('peer') || t.includes('comparison'))) {
    peerComparison = 'high';
  } else if (mindset > 70) {
    peerComparison = 'low';
  }
  
  // Career clarity: Based on academic and cognitive signals
  const clarityScore = (signals.signalBands.academic + signals.signalBands.cognitive) / 2;
  let careerClarity: 'low' | 'moderate' | 'high' = 'moderate';
  if (clarityScore < 40 || tagStrings.some(t => t.includes('confused') || t.includes('clarity'))) {
    careerClarity = 'low';
  } else if (clarityScore > 70) {
    careerClarity = 'high';
  }
  
  return {
    boardExamPressure,
    parentalExpectations,
    peerComparison,
    careerClarity
  };
}

/**
 * Generate encouragement message
 */
function generateEncouragementMessage(
  emotionalState: EmotionalState,
  barriers: PsychologicalBarriers,
  strengths: Strengths,
  indianContext: JEE12thPsychologyProfile['indianContextAwareness']
): string {
  const messages: string[] = [];
  
  // Base message based on stress level
  if (emotionalState.stressLevel === 'high') {
    messages.push("It's normal to feel stressed in 12th grade - you're balancing board exams and JEE preparation. With the right strategy, you can excel in both.");
  } else if (emotionalState.stressLevel === 'moderate') {
    messages.push("You're managing the dual preparation well. Focus on optimizing your time and maintaining balance.");
  } else {
    messages.push("You have good stress management. Use this stability to maximize your preparation efficiency.");
  }
  
  // Address specific barriers
  if (barriers.boardJEEBalanceConfusion) {
    messages.push("Balancing board exams and JEE is challenging but achievable. The key is smart time allocation and leveraging syllabus overlap.");
  }
  if (barriers.careerClarityLack) {
    messages.push("Career clarity will come with time. Focus on building a strong foundation first - good scores open more options.");
  }
  if (barriers.timeManagementStress) {
    messages.push("Time management is a skill you can develop. Start with a structured schedule and adjust based on what works for you.");
  }
  
  // Highlight strengths
  if (strengths.academicFoundation > 70) {
    messages.push("Your strong academic foundation is an asset. Build on it strategically.");
  }
  if (strengths.determination > 70) {
    messages.push("Your determination shows. Channel it into consistent, balanced preparation.");
  }
  
  // Address Indian context
  if (indianContext.boardExamPressure === 'high') {
    messages.push("Board exam pressure is natural, but remember: JEE and board preparation complement each other. Smart planning helps you excel in both.");
  }
  if (indianContext.careerClarity === 'low') {
    messages.push("Many students are unclear about career paths at this stage. Focus on maximizing your options through strong performance.");
  }
  
  return messages.join(' ');
}

/**
 * Main function: Analyze JEE 12th psychology
 */
export function analyzeJEE12thPsychology(
  finalSignals: FinalSignals,
  responses?: Record<string, string>
): JEE12thPsychologyProfile {
  const tags = finalSignals.tagExtractions || [];
  
  // Analyze components
  const emotionalState = analyzeEmotionalState(finalSignals, tags);
  const barriers = identifyBarriers(finalSignals, tags);
  const strengths = assessStrengths(finalSignals);
  const supportNeeds = assessSupportNeeds(emotionalState, barriers, finalSignals);
  const indianContext = assessIndianContext(finalSignals, tags);
  const encouragementMessage = generateEncouragementMessage(emotionalState, barriers, strengths, indianContext);
  
  return {
    emotionalState,
    psychologicalBarriers: barriers,
    strengths,
    supportNeeds,
    encouragementMessage,
    indianContextAwareness: indianContext
  };
}


