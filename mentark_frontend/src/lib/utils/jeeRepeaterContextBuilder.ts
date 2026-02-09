/**
 * JEE REPEATER INDIAN CONTEXT BUILDER
 * 
 * Builds Indian context awareness for JEE repeaters, including:
 * - Coaching class culture (Kota, Delhi, etc.)
 * - Parental expectations and pressure
 * - Social stigma of "drop year"
 * - Peer comparison challenges
 * - Financial investment concerns
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';
import { RepeaterPsychologyProfile } from './jeeRepeaterPsychologyAnalyzer';

export interface IndianContext {
  coachingClassContext: {
    hasCoaching: boolean;
    coachingType: 'physical' | 'online' | 'hybrid' | 'none';
    coachingLocation?: string; // "Kota", "Delhi", "Hyderabad", etc.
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
function assessCoachingContext(signals: JEERepeaterSignalBands, tags: string[]): IndianContext['coachingClassContext'] {
  // Infer coaching from strategy effectiveness and time allocation
  const hasCoaching = signals.strategyEffectiveness > 60 || tags.some(t => t.includes('coaching') || t.includes('kota') || t.includes('delhi'));
  
  let coachingType: 'physical' | 'online' | 'hybrid' | 'none' = 'none';
  let coachingLocation: string | undefined;
  
  if (hasCoaching) {
    // Infer location from tags
    if (tags.some(t => t.includes('kota'))) {
      coachingLocation = 'Kota';
      coachingType = 'physical';
    } else if (tags.some(t => t.includes('delhi'))) {
      coachingLocation = 'Delhi';
      coachingType = 'physical';
    } else if (tags.some(t => t.includes('hyderabad'))) {
      coachingLocation = 'Hyderabad';
      coachingType = 'physical';
    } else if (tags.some(t => t.includes('online'))) {
      coachingType = 'online';
    } else {
      coachingType = 'hybrid'; // Assume hybrid if unclear
    }
  }
  
  const coachingHours = hasCoaching ? 3 : 0; // Typical coaching class: 3 hours/day
  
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
  psychology: RepeaterPsychologyProfile,
  signals: JEERepeaterSignalBands
): IndianContext['parentalExpectations'] {
  const pressureLevel = psychology.indianContextAwareness.parentalPressure;
  
  const expectations: string[] = [];
  if (pressureLevel === 'high') {
    expectations.push('High rank expectation (top 10,000 or better)');
    expectations.push('IIT/NIT admission expectation');
    expectations.push('Quick improvement expectation');
  } else if (pressureLevel === 'moderate') {
    expectations.push('Rank improvement expectation');
    expectations.push('Good college admission');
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
function assessSocialContext(psychology: RepeaterPsychologyProfile): IndianContext['socialContext'] {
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
function assessFinancialContext(psychology: RepeaterPsychologyProfile): IndianContext['financialContext'] {
  const financialConcern = psychology.indianContextAwareness.financialConcern;
  
  let investmentLevel: 'low' | 'moderate' | 'high' = 'moderate';
  if (financialConcern === 'high') {
    investmentLevel = 'high'; // High concern often means high investment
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
function generateGuidanceMessages(context: Omit<IndianContext, 'guidanceMessages'>): IndianContext['guidanceMessages'] {
  const parentalGuidance: string[] = [];
  const socialStigmaAddress: string[] = [];
  const financialReassurance: string[] = [];
  const peerComparisonManagement: string[] = [];
  
  // Parental guidance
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
  
  // Social stigma address
  if (context.socialContext.stigmaLevel === 'high') {
    socialStigmaAddress.push('Remember: Many successful engineers were repeaters');
    socialStigmaAddress.push('A drop year is a strategic choice, not a failure');
    socialStigmaAddress.push('Ignore negative comments from extended family or neighbors');
    socialStigmaAddress.push('Focus on your journey, not others\' opinions');
  } else if (context.socialContext.stigmaLevel === 'moderate') {
    socialStigmaAddress.push('Don\'t let "drop year" stigma affect your confidence');
    socialStigmaAddress.push('Your second attempt is a chance to prove yourself');
  }
  
  // Financial reassurance
  if (context.financialContext.financialPressure === 'high') {
    financialReassurance.push('Your family\'s investment shows their belief in you');
    financialReassurance.push('Focus on making the investment worthwhile through consistent effort');
    financialReassurance.push('Don\'t let financial pressure create unnecessary stress');
    financialReassurance.push('Remember: Education is an investment in your future');
  } else if (context.financialContext.financialPressure === 'moderate') {
    financialReassurance.push('Appreciate your family\'s support');
    financialReassurance.push('Focus on maximizing your preparation');
  }
  
  // Peer comparison management
  if (context.socialContext.peerComparison === 'high') {
    peerComparisonManagement.push('Stop comparing with batchmates who got into colleges');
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
 * Main function: Build Indian context
 */
export function buildIndianContext(
  finalSignals: FinalSignals,
  psychology: RepeaterPsychologyProfile
): IndianContext {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  const tags = finalSignals.tagExtractions?.map(t => t.tag.toLowerCase()) || [];
  
  // Assess components
  const coachingClassContext = assessCoachingContext(signals, tags);
  const parentalExpectations = assessParentalExpectations(psychology, signals);
  const socialContext = assessSocialContext(psychology);
  const financialContext = assessFinancialContext(psychology);
  
  // Build partial context
  const partialContext: Omit<IndianContext, 'guidanceMessages'> = {
    coachingClassContext,
    parentalExpectations,
    socialContext,
    financialContext
  };
  
  // Generate guidance messages
  const guidanceMessages = generateGuidanceMessages(partialContext);
  
  return {
    ...partialContext,
    guidanceMessages
  };
}

/**
 * Generate parental guidance summary
 */
export function generateParentalGuidanceSummary(context: IndianContext): string {
  const messages: string[] = [];
  
  if (context.parentalExpectations.pressureLevel === 'high') {
    messages.push('High parental expectations detected. It\'s important to have open communication with your parents about realistic goals and progress.');
  }
  
  if (context.financialContext.financialPressure === 'high') {
    messages.push('Financial investment pressure is high. Remember that your family\'s support shows their belief in you. Focus on consistent effort rather than worrying about the investment.');
  }
  
  if (context.socialContext.stigmaLevel === 'high') {
    messages.push('Social stigma around "drop year" is affecting you. Remember: Many successful people took time to find their path. Your second attempt is a strategic choice.');
  }
  
  if (messages.length === 0) {
    messages.push('Your family and social context seem supportive. Use this as a strength to maintain motivation.');
  }
  
  return messages.join(' ');
}


