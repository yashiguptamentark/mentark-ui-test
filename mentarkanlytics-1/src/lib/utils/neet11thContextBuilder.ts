/**
 * NEET 11TH CONTEXT BUILDER
 * 
 * Builds context awareness for NEET 11th students, including:
 * - Time availability (2 years until NEET)
 * - Foundation status (10th base strength)
 * - 11th progress (current syllabus completion)
 * - Early advantage opportunities
 * - Career exploration context
 * - Coaching and parental context
 */

import { FinalSignals } from '../types/signals';
import { Class11thSignalBands } from './neet11thSignalEngine';
import { NEET11thPsychologyProfile } from './neet11thPsychologyAnalyzer';
import { calculateNEETSubjectScores } from './subjectScoreCalculator';

export interface NEETTimeContext {
  monthsUntilNEET: number; // ~24 months
  timePressure: 'low' | 'moderate';
  advantage: 'high' | 'moderate' | 'low'; // Time advantage
  phases: Array<{
    phase: string;
    timeframe: string;
    focus: string;
  }>;
}

export interface NEETFoundationContext {
  tenthBaseStrength: 'strong' | 'moderate' | 'weak';
  gaps: string[];
  strengths: string[];
  buildingStrategy: string;
  priorityAreas: string[];
}

export interface NEETProgressContext {
  eleventhProgress: number; // 0-100
  subjectProgress: {
    biology: number;
    chemistry: number;
    physics: number;
  };
  onTrack: boolean;
  pace: 'ahead' | 'on_track' | 'behind';
  recommendations: string[];
}

export interface NEETEarlyAdvantageContext {
  currentPosition: 'ahead' | 'on_track' | 'behind';
  advancementOpportunity: 'high' | 'moderate' | 'low';
  strategies: string[];
  benefits: string[];
  timeline: string;
}

export interface NEETCareerContext {
  clarityLevel: 'high' | 'moderate' | 'low';
  medicalFieldInterest: string[]; // e.g., "MBBS", "Dentistry", "Veterinary"
  collegeTargeting: 'tier1' | 'tier2' | 'tier3' | 'exploring';
  explorationNeeds: string[];
}

export interface NEET11thContext {
  timeContext: NEETTimeContext;
  foundationContext: NEETFoundationContext;
  progressContext: NEETProgressContext;
  earlyAdvantageContext: NEETEarlyAdvantageContext;
  careerContext: NEETCareerContext;
  parentalContext: {
    expectations: 'low' | 'moderate' | 'high';
    supportLevel: 'high' | 'moderate' | 'low';
    communicationNeeds: string[];
  };
  coachingContext: {
    hasCoaching: boolean;
    influence: 'high' | 'moderate' | 'low';
    integration: string;
  };
  guidanceMessages: {
    foundation: string[];
    progress: string[];
    earlyAdvantage: string[];
    career: string[];
  };
}

/**
 * Assess time context
 */
function assessTimeContext(signals: FinalSignals): NEETTimeContext {
  const monthsUntilNEET = 24; // Approximate
  
  // Time pressure is low for 11th students
  const timePressure: 'low' | 'moderate' = 'low';
  
  // Time advantage (high because they have 2 years)
  const advantage: 'high' | 'moderate' | 'low' = 'high';
  
  // Phases (NEET-specific)
  const phases = [
    {
      phase: 'Foundation Building',
      timeframe: 'Months 1-6',
      focus: 'Strengthen 10th base + Learn 11th Biology/Chemistry/Physics concepts'
    },
    {
      phase: '11th Completion',
      timeframe: 'Months 7-12',
      focus: 'Complete 11th syllabus + Start 12th early (if ahead)'
    },
    {
      phase: '12th Learning',
      timeframe: 'Months 13-18',
      focus: '12th syllabus + Advanced practice + NCERT mastery'
    },
    {
      phase: 'Intensive NEET Preparation',
      timeframe: 'Months 19-24',
      focus: 'Mock tests + Revision + NEET-specific preparation'
    }
  ];
  
  return {
    monthsUntilNEET,
    timePressure,
    advantage,
    phases
  };
}

/**
 * Assess foundation context (NEET-specific: Biology, Chemistry, Physics)
 */
function assessFoundationContext(signals: FinalSignals, psychology: NEET11thPsychologyProfile): NEETFoundationContext {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
  const foundationStrength = signals_typed.tenthFoundationStrength || 50;
  const tenthBaseStrength = foundationStrength > 70 ? 'strong' : foundationStrength < 40 ? 'weak' : 'moderate';
  
  // Gaps (NEET: Biology, Chemistry, Physics)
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
  
  // Building strategy
  let buildingStrategy = '';
  if (tenthBaseStrength === 'weak') {
    buildingStrategy = 'Priority: Strengthen 10th foundation. Allocate dedicated time for 10th revision while learning 11th concepts. Focus on Biology (high weightage in NEET).';
  } else if (tenthBaseStrength === 'moderate') {
    buildingStrategy = 'Maintain 10th foundation while learning 11th. Regular revision of 10th concepts. Fill specific gaps as needed.';
  } else {
    buildingStrategy = 'You have a strong 10th base. Use this advantage to excel in 11th and get ahead early. Focus on advanced concepts.';
  }
  
  // Priority areas (weakest first)
  const priorityAreas = [...gaps];
  if (priorityAreas.length === 0) {
    priorityAreas.push('Maintain all subjects');
  }
  
  return {
    tenthBaseStrength,
    gaps,
    strengths,
    buildingStrategy,
    priorityAreas
  };
}

/**
 * Assess progress context (NEET: Biology, Chemistry, Physics)
 */
function assessProgressContext(signals: FinalSignals): NEETProgressContext {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
  // Calculate overall 11th progress (NEET: Biology, Chemistry, Physics)
  const biologyProgress = signals_typed.eleventhBiologyProgress || 50;
  const chemistryProgress = signals_typed.eleventhChemistryProgress || 50;
  const physicsProgress = signals_typed.eleventhPhysicsProgress || 50;
  const eleventhProgress = Math.round((biologyProgress + chemistryProgress + physicsProgress) / 3);
  
  // Determine pace (assuming 6 months into 11th, ~25% should be complete)
  const expectedProgress = 25; // 6 months = 25% of 2 years
  let pace: 'ahead' | 'on_track' | 'behind' = 'on_track';
  if (eleventhProgress > expectedProgress + 10) {
    pace = 'ahead';
  } else if (eleventhProgress < expectedProgress - 10) {
    pace = 'behind';
  }
  
  // Recommendations
  const recommendations: string[] = [];
  if (pace === 'behind') {
    recommendations.push('Accelerate 11th syllabus completion');
    recommendations.push('Focus on high-priority chapters first (especially Biology)');
  } else if (pace === 'ahead') {
    recommendations.push('Maintain pace and start 12th early');
    recommendations.push('Focus on concept depth over speed');
  } else {
    recommendations.push('Maintain current pace');
    recommendations.push('Focus on concept clarity and NCERT mastery');
  }
  
  return {
    eleventhProgress,
    subjectProgress: {
      biology: biologyProgress,
      chemistry: chemistryProgress,
      physics: physicsProgress
    },
    onTrack: pace === 'on_track' || pace === 'ahead',
    pace,
    recommendations
  };
}

/**
 * Assess early advantage context
 */
function assessEarlyAdvantageContext(signals: FinalSignals, psychology: NEET11thPsychologyProfile): NEETEarlyAdvantageContext {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
  const earlyPrepStatus = signals_typed.earlyPreparationStatus || 0;
  const advancementDesire = signals_typed.advancementDesire || 50;
  
  // Current position
  let currentPosition: 'ahead' | 'on_track' | 'behind' = 'on_track';
  if (earlyPrepStatus > 30) {
    currentPosition = 'ahead';
  } else if (signals_typed.eleventhBiologyProgress < 30 && signals_typed.eleventhChemistryProgress < 30) {
    currentPosition = 'behind';
  }
  
  // Advancement opportunity
  let advancementOpportunity: 'high' | 'moderate' | 'low' = 'moderate';
  if (psychology.foundationConfidence.level === 'high' && advancementDesire > 70) {
    advancementOpportunity = 'high';
  } else if (psychology.foundationConfidence.level === 'low') {
    advancementOpportunity = 'low';
  }
  
  // Strategies
  const strategies: string[] = [];
  if (advancementOpportunity === 'high') {
    strategies.push('Start 12th syllabus early (after completing 11th)');
    strategies.push('Focus on NCERT mastery and advanced questions');
    strategies.push('Participate in NEET mock tests early');
  } else if (advancementOpportunity === 'moderate') {
    strategies.push('Complete 11th syllabus thoroughly first');
    strategies.push('Then explore 12th concepts');
  } else {
    strategies.push('Focus on strengthening foundation first');
    strategies.push('Complete 11th syllabus before advancing');
  }
  
  // Benefits (NEET-specific)
  const benefits: string[] = [
    'More time for NCERT revision and practice',
    'Less pressure in 12th',
    'Better rank in NEET',
    'More medical college options'
  ];
  
  // Timeline
  const timeline = advancementOpportunity === 'high'
    ? 'Start 12th after 6-8 months of 11th'
    : advancementOpportunity === 'moderate'
    ? 'Start 12th after completing 11th (12 months)'
    : 'Focus on 11th first, then plan advancement';
  
  return {
    currentPosition,
    advancementOpportunity,
    strategies,
    benefits,
    timeline
  };
}

/**
 * Assess career context (NEET-specific: Medical fields)
 */
function assessCareerContext(signals: FinalSignals, psychology: NEET11thPsychologyProfile): NEETCareerContext {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
  // Clarity level (typically low in 11th)
  const clarityLevel = psychology.indianContextAwareness.careerClarity;
  
  // Medical field interest (would be extracted from responses)
  const medicalFieldInterest: string[] = [];
  if (signals_typed.ambitiousGoal > 70) {
    medicalFieldInterest.push('Exploring high-tier medical fields (MBBS, MD)');
  }
  if (signals_typed.seriousnessLevel > 60) {
    medicalFieldInterest.push('NEET-focused career path');
  }
  
  // College targeting
  let collegeTargeting: 'tier1' | 'tier2' | 'tier3' | 'exploring' = 'exploring';
  const academic = signals.signalBands.academic || 50;
  if (academic > 70 && signals_typed.ambitiousGoal > 70) {
    collegeTargeting = 'tier1'; // AIIMS, top medical colleges
  } else if (academic > 50) {
    collegeTargeting = 'tier2'; // Good medical colleges
  } else {
    collegeTargeting = 'tier3'; // Any medical college
  }
  
  // Exploration needs
  const explorationNeeds: string[] = [];
  if (clarityLevel === 'low') {
    explorationNeeds.push('Medical field exploration (MBBS, Dentistry, Veterinary, etc.)');
    explorationNeeds.push('Medical college research');
    explorationNeeds.push('Career path understanding');
  }
  
  return {
    clarityLevel,
    medicalFieldInterest,
    collegeTargeting,
    explorationNeeds
  };
}

/**
 * Generate guidance messages
 */
function generateGuidanceMessages(context: Omit<NEET11thContext, 'guidanceMessages'>): NEET11thContext['guidanceMessages'] {
  const foundation: string[] = [];
  const progress: string[] = [];
  const earlyAdvantage: string[] = [];
  const career: string[] = [];
  
  // Foundation guidance
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    foundation.push('Prioritize strengthening your 10th foundation - it\'s the base for 11th learning.');
    foundation.push('Allocate dedicated time for 10th revision while learning 11th concepts. Focus on Biology (high NEET weightage).');
  } else if (context.foundationContext.tenthBaseStrength === 'strong') {
    foundation.push('You have a strong foundation - use this advantage to excel in 11th.');
  }
  
  // Progress guidance
  if (context.progressContext.pace === 'behind') {
    progress.push('You\'re behind schedule. Focus on high-priority chapters and accelerate learning (especially Biology).');
  } else if (context.progressContext.pace === 'ahead') {
    progress.push('You\'re ahead! Maintain this pace and consider starting 12th early.');
  } else {
    progress.push('You\'re on track. Maintain consistency and focus on concept clarity and NCERT mastery.');
  }
  
  // Early advantage guidance
  if (context.earlyAdvantageContext.advancementOpportunity === 'high') {
    earlyAdvantage.push('You have high potential for early advantage. Plan to start 12th early.');
    earlyAdvantage.push('Focus on NCERT mastery and advanced questions.');
  } else {
    earlyAdvantage.push('Focus on completing 11th thoroughly first, then plan advancement.');
  }
  
  // Career guidance
  if (context.careerContext.clarityLevel === 'low') {
    career.push('It\'s normal to be unclear about medical fields in 11th. Explore different options (MBBS, Dentistry, etc.).');
    career.push('Focus on building a strong foundation - good NEET scores open more medical college options.');
  }
  
  return {
    foundation,
    progress,
    earlyAdvantage,
    career
  };
}

/**
 * Main function: Build NEET 11th context
 */
export function buildNEET11thContext(
  finalSignals: FinalSignals,
  psychology: NEET11thPsychologyProfile
): NEET11thContext {
  // Assess components
  const timeContext = assessTimeContext(finalSignals);
  const foundationContext = assessFoundationContext(finalSignals, psychology);
  const progressContext = assessProgressContext(finalSignals);
  const earlyAdvantageContext = assessEarlyAdvantageContext(finalSignals, psychology);
  const careerContext = assessCareerContext(finalSignals, psychology);
  
  // Parental context
  const parentalContext = {
    expectations: psychology.indianContextAwareness.parentalExpectations,
    supportLevel: psychology.indianContextAwareness.parentalExpectations === 'high' ? 'high' as const : 'moderate' as const,
    communicationNeeds: psychology.indianContextAwareness.parentalExpectations === 'high'
      ? ['Regular progress updates', 'Realistic expectation setting']
      : ['Periodic progress sharing']
  };
  
  // Coaching context
  const coachingContext = {
    hasCoaching: psychology.indianContextAwareness.coachingInfluence === 'high',
    influence: psychology.indianContextAwareness.coachingInfluence,
    integration: psychology.indianContextAwareness.coachingInfluence === 'high'
      ? 'Integrate coaching classes with self-study. Use coaching for concepts, self-study for practice and NCERT.'
      : 'Focus on self-study with strategic guidance and NCERT focus.'
  };
  
  // Build partial context
  const partialContext: Omit<NEET11thContext, 'guidanceMessages'> = {
    timeContext,
    foundationContext,
    progressContext,
    earlyAdvantageContext,
    careerContext,
    parentalContext,
    coachingContext
  };
  
  // Generate guidance messages
  const guidanceMessages = generateGuidanceMessages(partialContext);
  
  return {
    ...partialContext,
    guidanceMessages
  };
}


