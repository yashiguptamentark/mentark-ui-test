/**
 * NEET 11TH PSYCHOLOGY ANALYZER
 * 
 * Analyzes motivation, dedication, and psychological state for NEET 11th students.
 * Understands Indian context, age-specific psychology (16-17 years), and 11th-specific needs:
 * - Foundation building (no immediate pressure)
 * - Long-term motivation maintenance
 * - Study habits formation
 * - Early advantage mindset
 * - Career exploration (early stage)
 */

import { FinalSignals, TagExtraction } from '../types/signals';
import { Class11thSignalBands } from './neet11thSignalEngine';

export interface NEETMotivationProfile {
  type: 'intrinsic' | 'extrinsic' | 'mixed';
  level: 'high' | 'moderate' | 'low';
  sources: string[];
  sustainability: 'high' | 'moderate' | 'low';
}

export interface NEETDedicationAssessment {
  consistency: 'high' | 'moderate' | 'low';
  dailyHabits: string[];
  challenges: string[];
  improvementAreas: string[];
}

export interface NEETFoundationConfidence {
  level: 'high' | 'moderate' | 'low';
  gaps: string[];
  strengths: string[];
  buildingNeeds: string[];
}

export interface NEETSupportNeeds {
  academic: string[];
  motivational: string[];
  strategic: string[];
  clarity: string[];
}

export interface NEET11thPsychologyProfile {
  motivationProfile: NEETMotivationProfile;
  dedicationAssessment: NEETDedicationAssessment;
  foundationConfidence: NEETFoundationConfidence;
  supportNeeds: NEETSupportNeeds;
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
function analyzeMotivation(signals: FinalSignals): NEETMotivationProfile {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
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
    sources.push('Serious commitment to NEET');
  }
  if (signals_typed.ambitiousGoal > 70) {
    sources.push('High ambitions');
  }
  if (type === 'intrinsic') {
    sources.push('Intrinsic interest in medical field');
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
function assessDedication(signals: FinalSignals, tags: TagExtraction[]): NEETDedicationAssessment {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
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
function assessFoundationConfidence(signals: FinalSignals, tags: TagExtraction[]): NEETFoundationConfidence {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
  const foundationStrength = signals_typed.tenthFoundationStrength || 50;
  const level = foundationStrength > 70 ? 'high' : foundationStrength < 40 ? 'low' : 'moderate';
  
  // Gaps (NEET-specific: Biology, Chemistry, Physics)
  const gaps: string[] = [];
  if (signals_typed.tenthBiologyRetention < 50) {
    gaps.push('10th Biology');
  }
  if (signals_typed.tenthChemistryRetention < 50) {
    gaps.push('10th Chemistry');
  }
  if (signals_typed.tenthPhysicsRetention < 50) {
    gaps.push('10th Physics');
  }
  
  // Strengths
  const strengths: string[] = [];
  if (signals_typed.tenthBiologyRetention > 70) {
    strengths.push('10th Biology');
  }
  if (signals_typed.tenthChemistryRetention > 70) {
    strengths.push('10th Chemistry');
  }
  if (signals_typed.tenthPhysicsRetention > 70) {
    strengths.push('10th Physics');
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
  motivation: NEETMotivationProfile,
  dedication: NEETDedicationAssessment,
  foundation: NEETFoundationConfidence,
  signals: FinalSignals
): NEETSupportNeeds {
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
  
  // Strategic support (using cognitive band)
  if (signals.signalBands.cognitive < 50) {
    strategic.push('Study strategy guidance');
    strategic.push('Time management support');
  }

  // Clarity support (using mindset band)
  if (signals.signalBands.mindset < 50) {
    clarity.push('NEET preparation clarity');
    clarity.push('Career exploration support');
  }
  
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
function assessIndianContext(signals: FinalSignals, tags: TagExtraction[]): NEET11thPsychologyProfile['indianContextAwareness'] {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  const tagStrings = tags.map(t => t.tag.toLowerCase());
  
  // Parental expectations (typically moderate for 11th, starting to build)
  let parentalExpectations: 'low' | 'moderate' | 'high' = 'moderate';
  if (tagStrings.some(t => t.includes('parent') || t.includes('pressure') || t.includes('expectation'))) {
    parentalExpectations = 'high';
  } else if (signals_typed.seriousnessLevel < 40) {
    parentalExpectations = 'low';
  }
  
  // Peer comparison (typically moderate for 11th)
  let peerComparison: 'low' | 'moderate' | 'high' = 'moderate';
  if (tagStrings.some(t => t.includes('peer') || t.includes('comparison'))) {
    peerComparison = 'high';
  } else if (signals_typed.competitiveness < 40) {
    peerComparison = 'low';
  }
  
  // Coaching influence (typically moderate to high for 11th)
  let coachingInfluence: 'high' | 'moderate' | 'low' = 'moderate';
  if (tagStrings.some(t => t.includes('coaching') || t.includes('allen') || t.includes('aakash'))) {
    coachingInfluence = 'high';
  } else if (signals_typed.earlyPreparationStatus < 40) {
    coachingInfluence = 'low';
  }
  
  // Career clarity (typically low to moderate for 11th)
  let careerClarity: 'low' | 'moderate' | 'high' = 'low';
  if (signals_typed.seriousnessLevel > 70) {
    careerClarity = 'high';
  } else if (signals_typed.seriousnessLevel > 50) {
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
  motivation: NEETMotivationProfile,
  dedication: NEETDedicationAssessment,
  foundation: NEETFoundationConfidence,
  indianContext: NEET11thPsychologyProfile['indianContextAwareness']
): string {
  const messages: string[] = [];
  
  // Base message
  messages.push("You're starting early - that's a huge advantage! With 2 years until NEET, you have time to build a strong foundation.");
  
  // Foundation message
  if (foundation.level === 'low') {
    messages.push("Your 10th foundation needs strengthening - that's okay. We'll help you build it step by step.");
  } else if (foundation.level === 'high') {
    messages.push("You have a strong 10th base - use this advantage to excel in 11th and get ahead early.");
  }
  
  // Motivation message
  if (motivation.level === 'high' && motivation.sustainability === 'high') {
    messages.push("Your strong motivation is an asset - maintain it over the long term for success.");
  } else if (motivation.level === 'low') {
    messages.push("Building motivation is important - focus on why NEET matters to you and set clear goals.");
  }
  
  // Dedication message
  if (dedication.consistency === 'high') {
    messages.push("Your consistent study habits are excellent - keep maintaining them.");
  } else if (dedication.consistency === 'low') {
    messages.push("Building daily study habits is critical - start small and be consistent.");
  }
  
  // Context message
  if (indianContext.parentalExpectations === 'high') {
    messages.push("Parental expectations are high - communicate your progress regularly to manage expectations.");
  }
  if (indianContext.careerClarity === 'low') {
    messages.push("Career clarity is still developing - explore medical fields to understand your interests.");
  }
  
  return messages.join(' ');
}

/**
 * Main function: Analyze NEET 11th psychology
 */
export function analyzeNEET11thPsychology(
  finalSignals: FinalSignals,
  responses?: Record<string, string>
): NEET11thPsychologyProfile {
  const signals = finalSignals.signalBands as any as Class11thSignalBands;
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


