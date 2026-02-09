/**
 * NEET REPEATER PSYCHOLOGY ANALYZER
 * 
 * Analyzes emotional state, psychological barriers, and support needs for NEET repeaters.
 * Understands Indian context, age-specific psychology (18-19 years), and repeater-specific challenges.
 */

import { FinalSignals, TagExtraction } from '../types/signals';
import { RepeaterSignalBands } from './neetRepeaterSignalEngine';

export interface EmotionalState {
  recoveryLevel: 'fragile' | 'recovering' | 'stable' | 'strong';
  confidenceLevel: 'low' | 'moderate' | 'high';
  motivationLevel: 'low' | 'moderate' | 'high';
  stressLevel: 'low' | 'moderate' | 'high';
  anxietyTriggers: string[];
}

export interface PsychologicalBarriers {
  selfDoubt: boolean;
  comparisonTrap: boolean;
  perfectionism: boolean;
  procrastination: boolean;
  burnoutRisk: boolean;
}

export interface Strengths {
  resilience: number; // 0-100
  determination: number;
  selfAwareness: number;
  adaptability: number;
}

export interface SupportNeeds {
  emotional: string[];
  strategic: string[];
  practical: string[];
}

export interface NEETRepeaterPsychologyProfile {
  emotionalState: EmotionalState;
  psychologicalBarriers: PsychologicalBarriers;
  strengths: Strengths;
  supportNeeds: SupportNeeds;
  encouragementMessage: string;
  indianContextAwareness: {
    parentalPressure: 'low' | 'moderate' | 'high';
    socialStigma: 'low' | 'moderate' | 'high';
    financialConcern: 'low' | 'moderate' | 'high';
    peerComparison: 'low' | 'moderate' | 'high';
  };
}

/**
 * Analyze emotional recovery state
 */
function analyzeEmotionalRecovery(signals: RepeaterSignalBands): EmotionalState {
  const recovery = signals.emotionalRecovery || 50;
  const confidence = signals.confidenceRecovery || 50;
  const motivation = signals.motivationLevel || 50;
  const stress = signals.stressManagement || 50;
  
  // Determine recovery level
  let recoveryLevel: 'fragile' | 'recovering' | 'stable' | 'strong';
  if (recovery < 40) {
    recoveryLevel = 'fragile';
  } else if (recovery < 60) {
    recoveryLevel = 'recovering';
  } else if (recovery < 80) {
    recoveryLevel = 'stable';
  } else {
    recoveryLevel = 'strong';
  }
  
  // Identify anxiety triggers from signals (NEET-specific)
  const anxietyTriggers: string[] = [];
  if (signals.mockTestRegularity < 50) {
    anxietyTriggers.push('mock_tests');
  }
  if (signals.revisionEffectiveness < 50) {
    anxietyTriggers.push('revision_anxiety');
  }
  if (signals.scoreStability < 50) {
    anxietyTriggers.push('inconsistent_scores');
  }
  if (signals.chapterPrioritization < 50) {
    anxietyTriggers.push('difficult_chapters');
  }
  if (signals.currentMockAverage < 500) {
    anxietyTriggers.push('low_scores');
  }
  
  return {
    recoveryLevel,
    confidenceLevel: confidence < 40 ? 'low' : confidence < 70 ? 'moderate' : 'high',
    motivationLevel: motivation < 40 ? 'low' : motivation < 70 ? 'moderate' : 'high',
    stressLevel: stress < 40 ? 'high' : stress < 70 ? 'moderate' : 'low',
    anxietyTriggers
  };
}

/**
 * Identify psychological barriers
 */
function identifyBarriers(signals: RepeaterSignalBands, tags: TagExtraction[]): PsychologicalBarriers {
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  
  // Self-doubt: Low confidence recovery or tags indicating self-doubt
  const selfDoubt = signals.confidenceRecovery < 50 || 
                    tagStrings.some(t => t.includes('self_doubt') || t.includes('not_good_enough'));
  
  // Comparison trap: Tags about comparison or peer pressure
  const comparisonTrap = tagStrings.some(t => 
    t.includes('comparison') || 
    t.includes('peer_pressure') || 
    t.includes('batchmates') ||
    t.includes('others_better')
  );
  
  // Perfectionism: High revision effectiveness but low mock test regularity (over-revising, afraid to test)
  const perfectionism = signals.revisionEffectiveness > 80 && signals.mockTestRegularity < 50;
  
  // Procrastination: Low time allocation or tags about delaying
  const procrastination = signals.timeAllocation < 50 || 
                         tagStrings.some(t => t.includes('procrastination') || t.includes('delaying') || t.includes('avoiding'));
  
  // Burnout risk: Low emotional recovery AND low motivation
  const burnoutRisk = signals.emotionalRecovery < 50 && signals.motivationLevel < 50;
  
  return {
    selfDoubt,
    comparisonTrap,
    perfectionism,
    procrastination,
    burnoutRisk
  };
}

/**
 * Assess strengths
 */
function assessStrengths(signals: RepeaterSignalBands): Strengths {
  // Resilience: Based on emotional recovery and stress management
  const resilience = Math.round((signals.emotionalRecovery + signals.stressManagement) / 2);
  
  // Determination: Based on motivation level and strategy effectiveness
  const determination = Math.round((signals.motivationLevel + signals.strategyEffectiveness) / 2);
  
  // Self-awareness: Based on self-assessment accuracy
  const selfAwareness = signals.selfAssessmentAccuracy || 50;
  
  // Adaptability: Based on improvement trajectory and focus clarity
  const adaptability = Math.round((signals.mockScoreImprovement + signals.focusClarity) / 2);
  
  return {
    resilience: Math.max(0, Math.min(100, resilience)),
    determination: Math.max(0, Math.min(100, determination)),
    selfAwareness: Math.max(0, Math.min(100, selfAwareness)),
    adaptability: Math.max(0, Math.min(100, adaptability))
  };
}

/**
 * Assess support needs
 */
function assessSupportNeeds(
  emotionalState: EmotionalState,
  barriers: PsychologicalBarriers,
  signals: RepeaterSignalBands
): SupportNeeds {
  const emotional: string[] = [];
  const strategic: string[] = [];
  const practical: string[] = [];
  
  // Emotional support needs
  if (emotionalState.recoveryLevel === 'fragile') {
    emotional.push('validation');
    emotional.push('encouragement');
    emotional.push('realistic_expectations');
  }
  if (emotionalState.confidenceLevel === 'low') {
    emotional.push('confidence_building');
    emotional.push('success_stories');
  }
  if (barriers.selfDoubt) {
    emotional.push('self_acceptance');
    emotional.push('capability_validation');
  }
  if (barriers.comparisonTrap) {
    emotional.push('comparison_management');
    emotional.push('individual_progress_focus');
  }
  
  // Strategic support needs
  if (signals.strategyEffectiveness < 50) {
    strategic.push('study_plan');
    strategic.push('strategy_revision');
  }
  if (signals.timeAllocation < 50) {
    strategic.push('time_management');
    strategic.push('schedule_optimization');
  }
  if (signals.chapterPrioritization < 50) {
    strategic.push('chapter_prioritization');
    strategic.push('focus_areas');
  }
  if (signals.focusClarity < 50) {
    strategic.push('goal_clarity');
    strategic.push('priority_setting');
  }
  
  // Practical support needs
  if (signals.revisionFrequency < 50) {
    practical.push('revision_schedule');
    practical.push('retention_strategies');
  }
  if (signals.practiceIntensity < 50) {
    practical.push('practice_routine');
    practical.push('question_bank');
  }
  if (signals.mockTestRegularity < 50) {
    practical.push('mock_test_schedule');
    practical.push('exam_simulation');
  }
  
  return {
    emotional: [...new Set(emotional)],
    strategic: [...new Set(strategic)],
    practical: [...new Set(practical)]
  };
}

/**
 * Assess Indian context
 */
function assessIndianContext(signals: RepeaterSignalBands, tags: TagExtraction[]): NEETRepeaterPsychologyProfile['indianContextAwareness'] {
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  
  // Parental pressure (typically high for repeaters)
  let parentalPressure: 'low' | 'moderate' | 'high' = 'moderate';
  if (signals.stressManagement < 40 || tagStrings.some(t => t.includes('parent') || t.includes('pressure') || t.includes('expectation'))) {
    parentalPressure = 'high';
  } else if (signals.stressManagement > 70) {
    parentalPressure = 'low';
  }
  
  // Social stigma (typically moderate to high for repeaters)
  let socialStigma: 'low' | 'moderate' | 'high' = 'moderate';
  if (signals.emotionalRecovery < 40 || tagStrings.some(t => t.includes('stigma') || t.includes('shame') || t.includes('ashamed'))) {
    socialStigma = 'high';
  } else if (signals.emotionalRecovery > 70) {
    socialStigma = 'low';
  }
  
  // Financial concern (typically moderate to high for repeaters)
  let financialConcern: 'low' | 'moderate' | 'high' = 'moderate';
  if (tagStrings.some(t => t.includes('financial') || t.includes('money') || t.includes('cost'))) {
    financialConcern = 'high';
  } else if (signals.motivationLevel > 70) {
    financialConcern = 'low';
  }
  
  // Peer comparison (typically high for repeaters)
  let peerComparison: 'low' | 'moderate' | 'high' = 'moderate';
  if (tagStrings.some(t => t.includes('peer') || t.includes('comparison') || t.includes('batchmates'))) {
    peerComparison = 'high';
  } else if (signals.confidenceRecovery > 70) {
    peerComparison = 'low';
  }
  
  return {
    parentalPressure,
    socialStigma,
    financialConcern,
    peerComparison
  };
}

/**
 * Generate encouragement message
 */
function generateEncouragementMessage(
  emotionalState: EmotionalState,
  barriers: PsychologicalBarriers,
  strengths: Strengths,
  indianContext: NEETRepeaterPsychologyProfile['indianContextAwareness']
): string {
  const messages: string[] = [];
  
  // Base message
  messages.push("You're taking a second chance - that's brave. Let's make this attempt count.");
  
  // Recovery message
  if (emotionalState.recoveryLevel === 'fragile') {
    messages.push("You're still recovering emotionally - that's okay. We'll build your confidence step by step.");
  } else if (emotionalState.recoveryLevel === 'strong') {
    messages.push("You've recovered well emotionally - use this strength to push forward.");
  }
  
  // Strength message
  if (strengths.resilience > 70) {
    messages.push("Your resilience is strong - that's your greatest asset.");
  }
  if (strengths.determination > 70) {
    messages.push("You're determined to succeed - channel this determination into focused action.");
  }
  
  // Barrier message
  if (barriers.selfDoubt) {
    messages.push("Self-doubt is normal - but you're capable of more than you think.");
  }
  if (barriers.comparisonTrap) {
    messages.push("Don't compare yourself to others - focus on your own improvement journey.");
  }
  
  // Context message
  if (indianContext.parentalPressure === 'high') {
    messages.push("Parental pressure is high - communicate your progress regularly to manage expectations.");
  }
  if (indianContext.socialStigma === 'high') {
    messages.push("Social stigma exists - but remember, this is YOUR journey. Your success will silence critics.");
  }
  
  return messages.join(' ');
}

/**
 * Main function: Analyze NEET repeater psychology
 */
export function analyzeNEETRepeaterPsychology(
  finalSignals: FinalSignals,
  responses?: Record<string, string>
): NEETRepeaterPsychologyProfile {
  const signals = finalSignals.signalBands as any as RepeaterSignalBands;
  const tags = finalSignals.tagExtractions || [];
  
  // Analyze components
  const emotionalState = analyzeEmotionalRecovery(signals);
  const psychologicalBarriers = identifyBarriers(signals, tags);
  const strengths = assessStrengths(signals);
  const supportNeeds = assessSupportNeeds(emotionalState, psychologicalBarriers, signals);
  const indianContext = assessIndianContext(signals, tags);
  const encouragementMessage = generateEncouragementMessage(emotionalState, psychologicalBarriers, strengths, indianContext);
  
  return {
    emotionalState,
    psychologicalBarriers,
    strengths,
    supportNeeds,
    encouragementMessage,
    indianContextAwareness: indianContext
  };
}


