/**
 * NEET REPEATER INDIAN CONTEXT BUILDER
 * 
 * Builds Indian context awareness for NEET repeaters, including:
 * - Coaching class culture (Allen, Aakash, etc.)
 * - Parental expectations and pressure
 * - Social stigma of "drop year"
 * - Peer comparison challenges
 * - Financial investment concerns
 */

import { FinalSignals } from '../types/signals';
import { RepeaterSignalBands } from './neetRepeaterSignalEngine';
import { NEETRepeaterPsychologyProfile } from './neetRepeaterPsychologyAnalyzer';

export interface NEETRepeaterContext {
  coachingClassContext: {
    hasCoaching: boolean;
    coachingType: 'physical' | 'online' | 'hybrid' | 'none';
    coachingLocation?: string; // "Allen", "Aakash", "Resonance", etc.
    coachingHours: number;
    coachingEffectiveness: 'high' | 'moderate' | 'low';
  };
  parentalExpectations: {
    pressureLevel: 'low' | 'moderate' | 'high';
    expectations: string[];
    communicationNeeds: string[];
    supportType: 'financial' | 'emotional' | 'strategic' | 'mixed';
  };
  socialContext: {
    stigmaLevel: 'low' | 'moderate' | 'high';
    peerComparison: 'low' | 'moderate' | 'high';
    extendedFamilyPressure: 'low' | 'moderate' | 'high';
    neighborPressure: 'low' | 'moderate' | 'high';
  };
  financialContext: {
    investmentLevel: 'low' | 'moderate' | 'high';
    financialPressure: 'low' | 'moderate' | 'high';
    concerns: string[];
  };
  guidanceMessages: {
    parentalGuidance: string[];
    socialStigmaAddress: string[];
    financialReassurance: string[];
    peerComparisonManagement: string[];
  };
}

/**
 * Assess coaching class context
 */
function assessCoachingContext(signals: RepeaterSignalBands, tags: string[]): NEETRepeaterContext['coachingClassContext'] {
  const hasCoaching = signals.strategyEffectiveness > 60 || tags.some(t => t.includes('coaching') || t.includes('allen') || t.includes('aakash'));
  
  let coachingType: 'physical' | 'online' | 'hybrid' | 'none' = 'none';
  let coachingLocation: string | undefined;
  
  if (hasCoaching) {
    if (tags.some(t => t.includes('allen'))) {
      coachingLocation = 'Allen';
      coachingType = 'physical';
    } else if (tags.some(t => t.includes('aakash'))) {
      coachingLocation = 'Aakash';
      coachingType = 'physical';
    } else if (tags.some(t => t.includes('resonance'))) {
      coachingLocation = 'Resonance';
      coachingType = 'physical';
    } else if (tags.some(t => t.includes('online'))) {
      coachingType = 'online';
    } else {
      coachingType = 'hybrid';
    }
  }
  
  const coachingHours = hasCoaching ? 3 : 0;
  
  let coachingEffectiveness: 'high' | 'moderate' | 'low' = 'moderate';
  if (signals.strategyEffectiveness > 70) {
    coachingEffectiveness = 'high';
  } else if (signals.strategyEffectiveness < 50) {
    coachingEffectiveness = 'low';
  }
  
  return {
    hasCoaching,
    coachingType,
    coachingLocation,
    coachingHours,
    coachingEffectiveness
  };
}

/**
 * Assess parental expectations
 */
function assessParentalExpectations(
  psychology: NEETRepeaterPsychologyProfile,
  signals: RepeaterSignalBands
): NEETRepeaterContext['parentalExpectations'] {
  const pressureLevel = psychology.indianContextAwareness.parentalPressure;
  
  const expectations: string[] = [];
  if (pressureLevel === 'high') {
    expectations.push('High rank expectation (top 10,000 or better)');
    expectations.push('Medical college admission expectation');
    expectations.push('Quick improvement expectation');
  } else if (pressureLevel === 'moderate') {
    expectations.push('Rank improvement expectation');
    expectations.push('Good medical college admission');
  } else {
    expectations.push('Best effort expectation');
  }
  
  const communicationNeeds: string[] = [];
  if (pressureLevel === 'high') {
    communicationNeeds.push('Regular progress updates');
    communicationNeeds.push('Realistic expectation setting');
    communicationNeeds.push('Emotional support communication');
  } else {
    communicationNeeds.push('Periodic progress sharing');
  }
  
  let supportType: 'financial' | 'emotional' | 'strategic' | 'mixed' = 'mixed';
  if (psychology.indianContextAwareness.financialConcern === 'high') {
    supportType = 'financial';
  } else if (pressureLevel === 'high') {
    supportType = 'emotional';
  } else if (signals.strategyEffectiveness < 50) {
    supportType = 'strategic';
  }
  
  return {
    pressureLevel,
    expectations,
    communicationNeeds,
    supportType
  };
}

/**
 * Assess social context
 */
function assessSocialContext(psychology: NEETRepeaterPsychologyProfile): NEETRepeaterContext['socialContext'] {
  return {
    stigmaLevel: psychology.indianContextAwareness.socialStigma,
    peerComparison: psychology.indianContextAwareness.peerComparison,
    extendedFamilyPressure: psychology.indianContextAwareness.socialStigma === 'high' ? 'high' : 'moderate',
    neighborPressure: psychology.indianContextAwareness.socialStigma === 'high' ? 'moderate' : 'low'
  };
}

/**
 * Assess financial context
 */
function assessFinancialContext(psychology: NEETRepeaterPsychologyProfile): NEETRepeaterContext['financialContext'] {
  const financialConcern = psychology.indianContextAwareness.financialConcern;
  
  let investmentLevel: 'low' | 'moderate' | 'high' = 'moderate';
  if (financialConcern === 'high') {
    investmentLevel = 'high';
  }
  
  const concerns: string[] = [];
  if (financialConcern === 'high') {
    concerns.push('Coaching fees and expenses');
    concerns.push('Return on investment pressure');
    concerns.push('Family financial burden');
  } else if (financialConcern === 'moderate') {
    concerns.push('Coaching expenses');
  }
  
  return {
    investmentLevel,
    financialPressure: financialConcern,
    concerns
  };
}

/**
 * Generate guidance messages
 */
function generateGuidanceMessages(context: Omit<NEETRepeaterContext, 'guidanceMessages'>): NEETRepeaterContext['guidanceMessages'] {
  const parentalGuidance: string[] = [];
  const socialStigmaAddress: string[] = [];
  const financialReassurance: string[] = [];
  const peerComparisonManagement: string[] = [];
  
  if (context.parentalExpectations.pressureLevel === 'high') {
    parentalGuidance.push('Have an honest conversation with parents about realistic expectations');
    parentalGuidance.push('Share your progress regularly to build trust');
    parentalGuidance.push('Communicate challenges, not just successes');
    parentalGuidance.push('Ask for emotional support, not just results');
  } else if (context.parentalExpectations.pressureLevel === 'moderate') {
    parentalGuidance.push('Keep parents informed about your preparation');
    parentalGuidance.push('Share both achievements and challenges');
  } else {
    parentalGuidance.push('Maintain open communication with parents');
  }
  
  if (context.socialContext.stigmaLevel === 'high') {
    socialStigmaAddress.push('Remember: Many successful doctors were repeaters');
    socialStigmaAddress.push('A drop year is a strategic choice, not a failure');
    socialStigmaAddress.push('Ignore negative comments from extended family or neighbors');
    socialStigmaAddress.push('Focus on your journey, not others\' opinions');
  } else if (context.socialContext.stigmaLevel === 'moderate') {
    socialStigmaAddress.push('Don\'t let "drop year" stigma affect your confidence');
    socialStigmaAddress.push('Your second attempt is a chance to prove yourself');
  }
  
  if (context.financialContext.financialPressure === 'high') {
    financialReassurance.push('Your family\'s investment shows their belief in you');
    financialReassurance.push('Focus on making the investment worthwhile through consistent effort');
    financialReassurance.push('Don\'t let financial pressure create unnecessary stress');
    financialReassurance.push('Remember: Education is an investment in your future');
  } else if (context.financialContext.financialPressure === 'moderate') {
    financialReassurance.push('Appreciate your family\'s support');
    financialReassurance.push('Focus on maximizing your preparation');
  }
  
  if (context.socialContext.peerComparison === 'high') {
    peerComparisonManagement.push('Stop comparing with batchmates who got into medical colleges');
    peerComparisonManagement.push('Your journey is unique - focus on your own progress');
    peerComparisonManagement.push('Social media can amplify comparison - limit exposure if needed');
    peerComparisonManagement.push('Remember: Everyone has their own timeline');
  } else if (context.socialContext.peerComparison === 'moderate') {
    peerComparisonManagement.push('Focus on your own improvement, not others\' achievements');
    peerComparisonManagement.push('Use others\' success as motivation, not pressure');
  }
  
  return {
    parentalGuidance,
    socialStigmaAddress,
    financialReassurance,
    peerComparisonManagement
  };
}

/**
 * Main function: Build NEET repeater context
 */
export function buildNEETRepeaterContext(
  finalSignals: FinalSignals,
  psychology: NEETRepeaterPsychologyProfile
): NEETRepeaterContext {
  const signals = finalSignals.signalBands as any as RepeaterSignalBands;
  const tags = finalSignals.tagExtractions?.map(t => t.tag.toLowerCase()) || [];
  
  const coachingClassContext = assessCoachingContext(signals, tags);
  const parentalExpectations = assessParentalExpectations(psychology, signals);
  const socialContext = assessSocialContext(psychology);
  const financialContext = assessFinancialContext(psychology);
  
  const partialContext: Omit<NEETRepeaterContext, 'guidanceMessages'> = {
    coachingClassContext,
    parentalExpectations,
    socialContext,
    financialContext
  };
  
  const guidanceMessages = generateGuidanceMessages(partialContext);
  
  return {
    ...partialContext,
    guidanceMessages
  };
}


