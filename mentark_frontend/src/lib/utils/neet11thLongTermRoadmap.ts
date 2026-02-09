/**
 * NEET 11TH LONG-TERM ROADMAP
 * 
 * Generates 2-year timeline roadmap for foundation building and NEET preparation:
 * - Phase-based approach (Foundation, 11th Completion, 12th Learning, Intensive Prep)
 * - Foundation building milestones
 * - 11th completion goals
 * - Early advantage opportunities
 * - Long-term planning
 */

import { FinalSignals } from '../types/signals';
import { Class11thSignalBands } from './neet11thSignalEngine';
import { NEET11thPsychologyProfile } from './neet11thPsychologyAnalyzer';
import { NEET11thContext } from './neet11thContextBuilder';
import { NEET11thFoundationPlan } from './neet11thFoundationImprovementPlan';

export interface NEETRoadmapPhase {
  phase: string;
  timeframe: string;
  focus: string;
  foundationGoals: string[];
  eleventhGoals: string[];
  milestones: string[];
  earlyAdvantageOpportunities: string[];
  expectedOutcomes: string[];
}

export interface NEET11thLongTermRoadmap {
  currentState: {
    foundationStrength: number;
    eleventhProgress: number;
    overallReadiness: number;
    emotionalState: string;
  };
  targetState: {
    foundationStrength: number;
    eleventhCompletion: number;
    twelfthProgress: number;
    neetReadiness: number;
    realisticExpectation: string;
  };
  phases: NEETRoadmapPhase[];
  earlyAdvantagePath: {
    opportunities: string[];
    timeline: string;
    benefits: string[];
    prerequisites: string[];
  };
  successProbability: number;
  keyInsights: string[];
  warningSigns: string[];
  supportStrategies: string[];
}

/**
 * Calculate phase milestones (NEET-specific)
 */
function calculatePhaseMilestones(
  phaseIndex: number,
  foundationPlan: NEET11thFoundationPlan,
  context: NEET11thContext,
  psychology: NEET11thPsychologyProfile
): NEETRoadmapPhase {
  const phases: NEETRoadmapPhase[] = [
    {
      phase: 'Foundation Building',
      timeframe: 'Months 1-6',
      focus: 'Strengthen 10th foundation + Learn 11th concepts',
      foundationGoals: [
        'Fill 10th foundation gaps (Biology priority)',
        'Strengthen weak areas',
        'Maintain strong areas'
      ],
      eleventhGoals: [
        'Complete 25-30% of 11th syllabus',
        'Build concept clarity (NCERT-first)',
        'Form study habits'
      ],
      milestones: [
        'Complete 10th foundation gaps',
        'Master 3-4 high-priority 11th Biology chapters',
        'Establish daily study routine'
      ],
      earlyAdvantageOpportunities: [
        'Start advanced problem-solving',
        'Explore NEET mock tests'
      ],
      expectedOutcomes: [
        'Strong 10th foundation',
        'Good 11th progress',
        'Established study habits'
      ]
    },
    {
      phase: '11th Completion',
      timeframe: 'Months 7-12',
      focus: 'Complete 11th syllabus + Start 12th early',
      foundationGoals: [
        'Maintain 10th foundation',
        'Connect 10th-11th concepts'
      ],
      eleventhGoals: [
        'Complete 80-100% of 11th syllabus',
        'Deepen concept understanding (NCERT mastery)',
        'Practice NEET-level problems'
      ],
      milestones: [
        'Complete 11th syllabus',
        'Master all 11th concepts',
        'Start 12th syllabus (if ahead)'
      ],
      earlyAdvantageOpportunities: [
        'Begin 12th syllabus',
        'Focus on NCERT mastery',
        'Participate in NEET mock tests'
      ],
      expectedOutcomes: [
        '11th syllabus complete',
        'Strong concept clarity',
        'Early 12th start (if applicable)'
      ]
    },
    {
      phase: '12th Learning',
      timeframe: 'Months 13-18',
      focus: '12th syllabus + Advanced practice',
      foundationGoals: [
        'Maintain foundation',
        'Quick revision as needed'
      ],
      eleventhGoals: [
        'Revise 11th concepts',
        'Practice 11th problems'
      ],
      milestones: [
        'Complete 12th syllabus',
        'Strong problem-solving skills',
        'Good NEET mock test scores'
      ],
      earlyAdvantageOpportunities: [
        'Advanced NEET preparation',
        'Previous year NEET questions',
        'Competitive exam practice'
      ],
      expectedOutcomes: [
        '12th syllabus complete',
        'Advanced preparation',
        'Strong mock test performance'
      ]
    },
    {
      phase: 'Intensive NEET Preparation',
      timeframe: 'Months 19-24',
      focus: 'Mock tests + Revision + NEET preparation',
      foundationGoals: [
        'Quick foundation revision',
        'Maintain base strength'
      ],
      eleventhGoals: [
        '11th revision',
        '11th problem practice'
      ],
      milestones: [
        'Complete syllabus revision',
        'Strong NEET mock test scores',
        'NEET readiness'
      ],
      earlyAdvantageOpportunities: [
        'Advanced problem-solving',
        'Time management',
        'Exam strategy'
      ],
      expectedOutcomes: [
        'NEET readiness',
        'Target rank achievement',
        'Medical college admission success'
      ]
    }
  ];
  
  return phases[phaseIndex] || phases[0];
}

/**
 * Calculate success probability
 */
function calculateSuccessProbability(
  roadmap: NEET11thLongTermRoadmap,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext
): number {
  let probability = 85; // Base probability (high because they have 2 years)
  
  // Adjust for foundation
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    probability -= 10;
  } else if (context.foundationContext.tenthBaseStrength === 'strong') {
    probability += 5;
  }
  
  // Adjust for dedication
  if (psychology.dedicationAssessment.consistency === 'low') {
    probability -= 15;
  } else if (psychology.dedicationAssessment.consistency === 'high') {
    probability += 10;
  }
  
  // Adjust for motivation
  if (psychology.motivationProfile.level === 'low') {
    probability -= 10;
  } else if (psychology.motivationProfile.level === 'high') {
    probability += 5;
  }
  
  // Adjust for progress
  if (context.progressContext.pace === 'behind') {
    probability -= 5;
  } else if (context.progressContext.pace === 'ahead') {
    probability += 5;
  }
  
  return Math.min(95, Math.max(30, Math.round(probability)));
}

/**
 * Main function: Generate NEET 11th long-term roadmap
 */
export function generateNEET11thLongTermRoadmap(
  finalSignals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext,
  foundationPlan: NEET11thFoundationPlan
): NEET11thLongTermRoadmap {
  const signals_typed = finalSignals.signalBands as any as Class11thSignalBands;
  
  // Current state
  const currentState = {
    foundationStrength: signals_typed.tenthFoundationStrength || 50,
    eleventhProgress: context.progressContext.eleventhProgress,
    overallReadiness: Math.round((signals_typed.tenthFoundationStrength + context.progressContext.eleventhProgress) / 2),
    emotionalState: psychology.motivationProfile.level === 'high' ? 'Motivated and ready' :
                    psychology.motivationProfile.level === 'low' ? 'Need motivation boost' :
                    'Moderate motivation'
  };
  
  // Target state
  const targetState = {
    foundationStrength: Math.min(100, Math.round(currentState.foundationStrength + 30)),
    eleventhCompletion: 100,
    twelfthProgress: context.earlyAdvantageContext.advancementOpportunity === 'high' ? 80 : 60,
    neetReadiness: 85,
    realisticExpectation: context.earlyAdvantageContext.advancementOpportunity === 'high'
      ? 'Top medical colleges (AIIMS, top MBBS) with strong preparation'
      : 'Good medical colleges with consistent preparation'
  };
  
  // Phases
  const phases: NEETRoadmapPhase[] = [];
  for (let i = 0; i < 4; i++) {
    phases.push(calculatePhaseMilestones(i, foundationPlan, context, psychology));
  }
  
  // Early advantage path
  const earlyAdvantagePath = {
    opportunities: context.earlyAdvantageContext.strategies,
    timeline: context.earlyAdvantageContext.timeline,
    benefits: context.earlyAdvantageContext.benefits,
    prerequisites: psychology.foundationConfidence.level === 'high'
      ? ['Strong foundation', 'Consistent study', 'Early start']
      : ['Strengthen foundation first', 'Build study habits', 'Maintain consistency']
  };
  
  // Key insights
  const keyInsights: string[] = [
    `You have ${context.timeContext.monthsUntilNEET} months until NEET - use this time wisely to build a strong foundation.`,
    context.foundationContext.tenthBaseStrength === 'weak'
      ? 'Your 10th foundation needs strengthening. Prioritize this in the first 6 months.'
      : 'You have a strong 10th foundation - use this advantage to excel in 11th and get ahead.',
    context.progressContext.pace === 'behind'
      ? 'You\'re behind schedule. Focus on high-priority chapters and accelerate learning (especially Biology).'
      : context.progressContext.pace === 'ahead'
      ? 'You\'re ahead! Maintain this pace and consider starting 12th early.'
      : 'You\'re on track. Maintain consistency and focus on concept clarity and NCERT mastery.',
    'Biology has the highest weightage in NEET (90 marks) - prioritize NCERT Biology mastery.',
    'Focus on NCERT textbooks as primary resource - especially for Biology and Chemistry.'
  ];
  
  // Warning signs
  const warningSigns: string[] = [];
  if (psychology.dedicationAssessment.consistency === 'low') {
    warningSigns.push('Inconsistent study habits - focus on building daily routine');
  }
  if (psychology.motivationProfile.sustainability === 'low') {
    warningSigns.push('Motivation may decline over time - develop long-term goals');
  }
  if (context.progressContext.pace === 'behind') {
    warningSigns.push('Falling behind schedule - accelerate learning');
  }
  
  // Support strategies
  const supportStrategies: string[] = [
    'Maintain regular study schedule',
    'Take breaks to avoid burnout',
    'Seek help when stuck',
    'Track progress regularly',
    'Celebrate small wins'
  ];
  
  // Build roadmap
  const roadmap: NEET11thLongTermRoadmap = {
    currentState,
    targetState,
    phases,
    earlyAdvantagePath,
    successProbability: 0, // Will be calculated
    keyInsights,
    warningSigns,
    supportStrategies
  };
  
  // Calculate success probability
  roadmap.successProbability = calculateSuccessProbability(roadmap, psychology, context);
  
  return roadmap;
}


