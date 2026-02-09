/**
 * JEE 11TH PSYCHOLOGY ANALYZER
 * 
 * Analyzes motivation, dedication, and psychological state for JEE 11th students.
 * Understands Indian context, age-specific psychology (16-17 years), and 11th-specific needs:
 * - Foundation building (no immediate pressure)
 * - Long-term motivation maintenance
 * - Study habits formation
 * - Early advantage mindset
 * - Career exploration (early stage)
 */

import { FinalSignals, TagExtraction } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';

export interface MotivationProfile {
  type: 'intrinsic' | 'extrinsic' | 'mixed';
  level: 'high' | 'moderate' | 'low';
  sources: string[];
  sustainability: 'high' | 'moderate' | 'low';
}

export interface DedicationAssessment {
  consistency: 'high' | 'moderate' | 'low';
  dailyHabits: string[];
  challenges: string[];
  improvementAreas: string[];
}

export interface FoundationConfidence {
  level: 'high' | 'moderate' | 'low';
  gaps: string[];
  strengths: string[];
  buildingNeeds: string[];
}

export interface SupportNeeds {
  academic: string[];
  motivational: string[];
  strategic: string[];
  clarity: string[];
}

export interface JEE11thPsychologyProfile {
  motivationProfile: MotivationProfile;
  dedicationAssessment: DedicationAssessment;
  foundationConfidence: FoundationConfidence;
  supportNeeds: SupportNeeds;
  encouragementMessage: string;
  indianContextAwareness: {
    parentalExpectations: 'low' | 'moderate' | 'high';
    peerComparison: 'low' | 'moderate' | 'high';
    coachingInfluence: 'high' | 'moderate' | 'low';
    careerClarity: 'low' | 'moderate' | 'high';
  };
}

/**
 * Analyze motivation profile
 */
function analyzeMotivation(signals: FinalSignals): MotivationProfile {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  
  const motivationTypeScore = signals_typed.motivationType || 50;
  const seriousness = signals_typed.seriousnessLevel || 50;
  const competitiveness = signals_typed.competitiveness || 50;
  
  // Determine motivation type
  let type: 'intrinsic' | 'extrinsic' | 'mixed' = 'mixed';
  if (motivationTypeScore > 70) {
    type = 'intrinsic';
  } else if (motivationTypeScore < 40) {
    type = 'extrinsic';
  }
  
  // Determine level
  const avgMotivation = (seriousness + competitiveness) / 2;
  const level = avgMotivation > 70 ? 'high' : avgMotivation < 40 ? 'low' : 'moderate';
  
  // Identify sources
  const sources: string[] = [];
  if (competitiveness > 70) {
    sources.push('Competitive drive');
  }
  if (seriousness > 70) {
    sources.push('Serious commitment to JEE');
  }
  if (signals_typed.ambitiousGoal > 70) {
    sources.push('High ambitions');
  }
  if (type === 'intrinsic') {
    sources.push('Intrinsic interest in learning');
  } else if (type === 'extrinsic') {
    sources.push('External motivation (parents, peers)');
  }
  
  // Sustainability (intrinsic is more sustainable)
  const sustainability = type === 'intrinsic' ? 'high' : type === 'extrinsic' ? 'low' : 'moderate';
  
  return {
    type,
    level,
    sources,
    sustainability
  };
}

/**
 * Assess dedication
 */
function assessDedication(signals: FinalSignals, tags: TagExtraction[]): DedicationAssessment {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  
  const dedication = signals_typed.dedicationLevel || 50;
  const consistency = dedication > 70 ? 'high' : dedication < 40 ? 'low' : 'moderate';
  
  // Daily habits
  const dailyHabits: string[] = [];
  if (dedication > 70) {
    dailyHabits.push('Consistent daily study');
    dailyHabits.push('Regular revision');
  } else if (dedication < 40) {
    dailyHabits.push('Irregular study schedule');
    dailyHabits.push('Inconsistent revision');
  } else {
    dailyHabits.push('Moderate consistency');
  }
  
  // Challenges
  const challenges: string[] = [];
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  
  if (dedication < 50) {
    challenges.push('Maintaining daily consistency');
  }
  if (tagStrings.some(t => t.includes('procrastination') || t.includes('lazy'))) {
    challenges.push('Procrastination');
  }
  if (tagStrings.some(t => t.includes('distraction') || t.includes('focus'))) {
    challenges.push('Maintaining focus');
  }
  if (signals_typed.resilienceLevel < 50) {
    challenges.push('Handling setbacks');
  }
  
  // Improvement areas
  const improvementAreas: string[] = [];
  if (dedication < 60) {
    improvementAreas.push('Build daily study routine');
  }
  if (signals_typed.resilienceLevel < 60) {
    improvementAreas.push('Develop resilience');
  }
  if (signals_typed.timeEfficiency < 60) {
    improvementAreas.push('Improve time efficiency');
  }
  
  return {
    consistency,
    dailyHabits,
    challenges,
    improvementAreas
  };
}

/**
 * Assess foundation confidence
 */
function assessFoundationConfidence(signals: FinalSignals, tags: TagExtraction[]): FoundationConfidence {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  
  const foundationStrength = signals_typed.tenthFoundationStrength || 50;
  const level = foundationStrength > 70 ? 'high' : foundationStrength < 40 ? 'low' : 'moderate';
  
  // Gaps
  const gaps: string[] = [];
  if (signals_typed.tenthMathRetention < 50) {
    gaps.push('10th Mathematics');
  }
  if (signals_typed.tenthPhysicsRetention < 50) {
    gaps.push('10th Physics');
  }
  if (signals_typed.tenthChemistryRetention < 50) {
    gaps.push('10th Chemistry');
  }
  
  // Strengths
  const strengths: string[] = [];
  if (signals_typed.tenthMathRetention > 70) {
    strengths.push('10th Mathematics');
  }
  if (signals_typed.tenthPhysicsRetention > 70) {
    strengths.push('10th Physics');
  }
  if (signals_typed.tenthChemistryRetention > 70) {
    strengths.push('10th Chemistry');
  }
  
  // Building needs
  const buildingNeeds: string[] = [];
  if (foundationStrength < 60) {
    buildingNeeds.push('Strengthen 10th foundation');
  }
  if (gaps.length > 0) {
    buildingNeeds.push(`Fill gaps in: ${gaps.join(', ')}`);
  }
  if (signals_typed.conceptualClarity < 60) {
    buildingNeeds.push('Improve conceptual clarity');
  }
  
  return {
    level,
    gaps,
    strengths,
    buildingNeeds
  };
}

/**
 * Assess support needs
 */
function assessSupportNeeds(
  motivation: MotivationProfile,
  dedication: DedicationAssessment,
  foundation: FoundationConfidence,
  signals: FinalSignals
): SupportNeeds {
  const academic: string[] = [];
  const motivational: string[] = [];
  const strategic: string[] = [];
  const clarity: string[] = [];
  
  // Academic support
  if (foundation.level === 'low') {
    academic.push('Foundation building guidance');
    academic.push('10th revision support');
  }
  if (signals.signalBands.academic < 50) {
    academic.push('11th concept clarity');
  }
  
  // Motivational support
  if (motivation.level === 'low' || motivation.sustainability === 'low') {
    motivational.push('Motivation maintenance');
    motivational.push('Long-term goal setting');
  }
  if (dedication.consistency === 'low') {
    motivational.push('Habit formation support');
  }
  
  // Strategic support
  if (dedication.challenges.length > 0) {
    strategic.push('Study strategy optimization');
  }
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  if (signals_typed.studyStrategyQuality < 60) {
    strategic.push('Smart study techniques');
  }
  if (signals_typed.chapterPrioritization < 60) {
    strategic.push('Chapter prioritization guidance');
  }
  
  // Clarity support
  if (signals_typed.earlyPreparationStatus < 50) {
    clarity.push('Early advantage strategies');
  }
  clarity.push('Career exploration guidance');
  clarity.push('Long-term planning');
  
  return {
    academic: [...new Set(academic)],
    motivational: [...new Set(motivational)],
    strategic: [...new Set(strategic)],
    clarity: [...new Set(clarity)]
  };
}

/**
 * Assess Indian context
 */
function assessIndianContext(signals: FinalSignals, tags: TagExtraction[]): JEE11thPsychologyProfile['indianContextAwareness'] {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  
  // Parental expectations (typically moderate for 11th, less than 12th)
  let parentalExpectations: 'low' | 'moderate' | 'high' = 'moderate';
  if (signals_typed.seriousnessLevel > 70 || tagStrings.some(t => t.includes('parent') || t.includes('expectation'))) {
    parentalExpectations = 'high';
  } else if (signals_typed.seriousnessLevel < 40) {
    parentalExpectations = 'low';
  }
  
  // Peer comparison (common in 11th)
  let peerComparison: 'low' | 'moderate' | 'high' = 'moderate';
  if (signals_typed.competitiveness > 70 || tagStrings.some(t => t.includes('peer') || t.includes('comparison'))) {
    peerComparison = 'high';
  } else if (signals_typed.competitiveness < 40) {
    peerComparison = 'low';
  }
  
  // Coaching influence (many 11th students attend coaching)
  const coachingInfluence: 'high' | 'moderate' | 'low' = tagStrings.some(t => t.includes('coaching')) ? 'high' : 'moderate';
  
  // Career clarity (typically low in 11th)
  let careerClarity: 'low' | 'moderate' | 'high' = 'low';
  if (signals_typed.ambitiousGoal > 70 && signals_typed.earlyPreparationStatus > 70) {
    careerClarity = 'moderate';
  }
  
  return {
    parentalExpectations,
    peerComparison,
    coachingInfluence,
    careerClarity
  };
}

/**
 * Generate encouragement message
 */
function generateEncouragementMessage(
  motivation: MotivationProfile,
  dedication: DedicationAssessment,
  foundation: FoundationConfidence,
  indianContext: JEE11thPsychologyProfile['indianContextAwareness']
): string {
  const messages: string[] = [];
  
  // Base message
  messages.push("You're in the foundation-building phase - this is the perfect time to build a strong base for JEE.");
  
  // Foundation message
  if (foundation.level === 'low') {
    messages.push("Your 10th foundation needs strengthening, but you have time. Focus on filling gaps while learning 11th concepts.");
  } else if (foundation.level === 'high') {
    messages.push("You have a strong 10th foundation - use this advantage to excel in 11th and get ahead early.");
  }
  
  // Dedication message
  if (dedication.consistency === 'high') {
    messages.push("Your consistent study habits are excellent. Maintain this momentum.");
  } else if (dedication.consistency === 'low') {
    messages.push("Building daily study habits now will set you up for success. Start small and be consistent.");
  }
  
  // Motivation message
  if (motivation.type === 'intrinsic') {
    messages.push("Your intrinsic motivation is a great asset - it will sustain you through the long journey ahead.");
  } else if (motivation.type === 'extrinsic') {
    messages.push("While external motivation helps, try to develop intrinsic interest in learning - it will last longer.");
  }
  
  // Time advantage
  messages.push("You have 2 years until JEE - use this time wisely to build a strong foundation and get ahead.");
  
  return messages.join(' ');
}

/**
 * Main function: Analyze JEE 11th psychology
 */
export function analyzeJEE11thPsychology(
  finalSignals: FinalSignals,
  responses?: Record<string, string>
): JEE11thPsychologyProfile {
  const tags = finalSignals.tagExtractions || [];
  
  // Analyze components
  const motivationProfile = analyzeMotivation(finalSignals);
  const dedicationAssessment = assessDedication(finalSignals, tags);
  const foundationConfidence = assessFoundationConfidence(finalSignals, tags);
  const supportNeeds = assessSupportNeeds(motivationProfile, dedicationAssessment, foundationConfidence, finalSignals);
  const indianContext = assessIndianContext(finalSignals, tags);
  const encouragementMessage = generateEncouragementMessage(motivationProfile, dedicationAssessment, foundationConfidence, indianContext);
  
  return {
    motivationProfile,
    dedicationAssessment,
    foundationConfidence,
    supportNeeds,
    encouragementMessage,
    indianContextAwareness: indianContext
  };
}


