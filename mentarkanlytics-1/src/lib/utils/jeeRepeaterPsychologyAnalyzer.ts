/**
 * JEE REPEATER PSYCHOLOGY ANALYZER
 * 
 * Analyzes emotional state, psychological barriers, and support needs for JEE repeaters.
 * Understands Indian context, age-specific psychology (18-19 years), and repeater-specific challenges.
 */

import { FinalSignals, TagExtraction } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';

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

export interface RepeaterPsychologyProfile {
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
function analyzeEmotionalRecovery(signals: JEERepeaterSignalBands): EmotionalState {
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
  
  // Identify anxiety triggers from signals
  const anxietyTriggers: string[] = [];
  if (signals.mockTestRegularity < 50) {
    anxietyTriggers.push('mock_tests');
  }
  if (signals.problemSolvingSpeed < 50) {
    anxietyTriggers.push('time_pressure');
  }
  if (signals.chapterPrioritization < 50) {
    anxietyTriggers.push('difficult_chapters');
  }
  if (signals.scoreStability < 50) {
    anxietyTriggers.push('inconsistent_scores');
  }
  if (signals.numericalAccuracy < 50) {
    anxietyTriggers.push('calculation_errors');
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
function identifyBarriers(signals: JEERepeaterSignalBands, tags: TagExtraction[]): PsychologicalBarriers {
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  
  // Self-doubt: Low confidence recovery or tags indicating self-doubt
  const selfDoubt = signals.confidenceRecovery < 50 || 
                    tagStrings.some(t => t.includes('self_doubt') || t.includes('self_doubt') || t.includes('not_good_enough'));
  
  // Comparison trap: Tags about comparison or peer pressure
  const comparisonTrap = tagStrings.some(t => 
    t.includes('comparison') || 
    t.includes('peer_pressure') || 
    t.includes('batchmates') ||
    t.includes('others_better')
  );
  
  // Perfectionism: High revision effectiveness but low problem-solving speed (over-revising, afraid to attempt)
  const perfectionism = signals.revisionEffectiveness > 80 && signals.problemSolvingSpeed < 50;
  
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
function assessStrengths(signals: JEERepeaterSignalBands): Strengths {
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
  signals: JEERepeaterSignalBands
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
  }
  if (signals.chapterPrioritization < 50) {
    strategic.push('chapter_prioritization');
  }
  if (signals.focusClarity < 50) {
    strategic.push('focus_clarification');
  }
  
  // Practical support needs
  if (signals.mockTestRegularity < 50) {
    practical.push('mock_test_strategy');
  }
  if (signals.revisionEffectiveness < 50) {
    practical.push('revision_techniques');
  }
  if (signals.problemSolvingSpeed < 50) {
    practical.push('problem_solving_techniques');
  }
  if (signals.numericalAccuracy < 50) {
    practical.push('calculation_practice');
  }
  if (barriers.perfectionism) {
    practical.push('mistake_acceptance');
    practical.push('progress_over_perfection');
  }
  
  return {
    emotional: [...new Set(emotional)], // Remove duplicates
    strategic: [...new Set(strategic)],
    practical: [...new Set(practical)]
  };
}

/**
 * Assess Indian context awareness
 */
function assessIndianContext(signals: JEERepeaterSignalBands, tags: TagExtraction[]): RepeaterPsychologyProfile['indianContextAwareness'] {
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  
  // Parental pressure: Infer from stress and motivation signals
  let parentalPressure: 'low' | 'moderate' | 'high' = 'moderate';
  if (signals.stressManagement < 40 || tagStrings.some(t => t.includes('parent') || t.includes('family_pressure'))) {
    parentalPressure = 'high';
  } else if (signals.stressManagement > 70) {
    parentalPressure = 'low';
  }
  
  // Social stigma: Infer from emotional recovery and comparison signals
  let socialStigma: 'low' | 'moderate' | 'high' = 'moderate';
  if (signals.emotionalRecovery < 40 || tagStrings.some(t => t.includes('stigma') || t.includes('drop_year'))) {
    socialStigma = 'high';
  } else if (signals.emotionalRecovery > 70) {
    socialStigma = 'low';
  }
  
  // Financial concern: Infer from motivation and stress (financial investment pressure)
  let financialConcern: 'low' | 'moderate' | 'high' = 'moderate';
  if (signals.motivationLevel < 40 || tagStrings.some(t => t.includes('financial') || t.includes('money'))) {
    financialConcern = 'high';
  } else if (signals.motivationLevel > 70) {
    financialConcern = 'low';
  }
  
  // Peer comparison: Based on comparison trap barrier
  let peerComparison: 'low' | 'moderate' | 'high' = 'moderate';
  if (tagStrings.some(t => t.includes('comparison') || t.includes('peer') || t.includes('batchmates'))) {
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
  indianContext: RepeaterPsychologyProfile['indianContextAwareness']
): string {
  const messages: string[] = [];
  
  // Base message based on recovery level
  if (emotionalState.recoveryLevel === 'fragile') {
    messages.push("It's completely normal to feel fragile after a setback. Many successful engineers were repeaters. Your journey is valid, and improvement is absolutely possible.");
  } else if (emotionalState.recoveryLevel === 'recovering') {
    messages.push("You're on the right track. Recovery takes time, and you're making progress. Every small improvement builds your confidence.");
  } else if (emotionalState.recoveryLevel === 'stable') {
    messages.push("You have a solid emotional foundation. Now focus on strategic improvement. You're capable of achieving your target rank.");
  } else {
    messages.push("You're in a strong position emotionally. Use this stability to push for significant rank improvement. You've got this!");
  }
  
  // Address specific barriers
  if (barriers.selfDoubt) {
    messages.push("Remember: One attempt doesn't define your capability. Many repeaters improve significantly in their second attempt.");
  }
  if (barriers.comparisonTrap) {
    messages.push("Focus on your own progress, not others'. Your journey is unique, and comparison only adds unnecessary pressure.");
  }
  if (barriers.burnoutRisk) {
    messages.push("Take care of your mental health. Sustainable progress is better than burnout. Balance is key.");
  }
  
  // Highlight strengths
  if (strengths.resilience > 70) {
    messages.push("Your resilience is a strength. Use it to bounce back from setbacks and maintain momentum.");
  }
  if (strengths.determination > 70) {
    messages.push("Your determination shows. Channel it into consistent, strategic preparation.");
  }
  
  // Address Indian context
  if (indianContext.parentalPressure === 'high') {
    messages.push("Parental expectations are natural, but remember: this is YOUR journey. Communicate your progress and challenges with them.");
  }
  if (indianContext.socialStigma === 'high') {
    messages.push("Ignore the 'drop year' stigma. Many successful people took time to find their path. Your second attempt is a strategic choice, not a failure.");
  }
  
  return messages.join(' ');
}

/**
 * Main function: Analyze repeater psychology
 */
export function analyzeRepeaterPsychology(
  finalSignals: FinalSignals,
  responses?: Record<string, string>
): RepeaterPsychologyProfile {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  const tags = finalSignals.tagExtractions || [];
  
  // Analyze components
  const emotionalState = analyzeEmotionalRecovery(signals);
  const barriers = identifyBarriers(signals, tags);
  const strengths = assessStrengths(signals);
  const supportNeeds = assessSupportNeeds(emotionalState, barriers, signals);
  const indianContext = assessIndianContext(signals, tags);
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


