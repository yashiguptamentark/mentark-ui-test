/**
 * JEE 11TH LONG-TERM ROADMAP
 * 
 * Generates 2-year timeline roadmap for foundation building and JEE preparation:
 * - Phase-based approach (Foundation, 11th Completion, 12th Learning, Intensive Prep)
 * - Foundation building milestones
 * - 11th completion goals
 * - Early advantage opportunities
 * - Long-term planning
 */

import { FinalSignals } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';
import { JEE11thPsychologyProfile } from './jee11thPsychologyAnalyzer';
import { JEE11thContext } from './jee11thContextBuilder';
import { JEE11thFoundationPlan } from './jee11thFoundationImprovementPlan';

export interface RoadmapPhase {
  phase: string; // "Foundation Building", "11th Completion", etc.
  timeframe: string; // "Months 1-6", "Months 7-12", etc.
  focus: string;
  foundationGoals: string[];
  eleventhGoals: string[];
  milestones: string[];
  earlyAdvantageOpportunities: string[];
  expectedOutcomes: string[];
}

export interface JEE11thLongTermRoadmap {
  currentState: {
    foundationStrength: number; // 0-100
    eleventhProgress: number; // 0-100
    overallReadiness: number; // 0-100
    emotionalState: string;
  };
  targetState: {
    foundationStrength: number;
    eleventhCompletion: number; // 0-100
    twelfthProgress: number; // 0-100
    jeeReadiness: number; // 0-100
    realisticExpectation: string;
  };
  phases: RoadmapPhase[];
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
 * Calculate phase milestones
 */
function calculatePhaseMilestones(
  phaseIndex: number,
  foundationPlan: JEE11thFoundationPlan,
  context: JEE11thContext,
  psychology: JEE11thPsychologyProfile
): RoadmapPhase {
  const phases = [
    {
      phase: 'Foundation Building',
      timeframe: 'Months 1-6',
      focus: 'Strengthen 10th foundation + Learn 11th concepts',
      foundationGoals: [
        'Fill 10th foundation gaps',
        'Strengthen weak areas',
        'Maintain strong areas'
      ],
      eleventhGoals: [
        'Complete 25-30% of 11th syllabus',
        'Build concept clarity',
        'Form study habits'
      ],
      milestones: [
        'Complete 10th foundation gaps',
        'Master 3-4 high-priority 11th chapters',
        'Establish daily study routine'
      ],
      earlyAdvantageOpportunities: [
        'Start advanced problem-solving',
        'Explore competitive exams'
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
        'Deepen concept understanding',
        'Practice problem-solving'
      ],
      milestones: [
        'Complete 11th syllabus',
        'Master all 11th concepts',
        'Start 12th syllabus (if ahead)'
      ],
      earlyAdvantageOpportunities: [
        'Begin 12th syllabus',
        'Focus on advanced problems',
        'Participate in mock tests'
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
      twelfthGoals: [
        'Complete 12th syllabus',
        'Advanced problem-solving',
        'Mock test practice'
      ],
      milestones: [
        'Complete 12th syllabus',
        'Strong problem-solving skills',
        'Good mock test scores'
      ],
      earlyAdvantageOpportunities: [
        'Advanced JEE preparation',
        'Previous year questions',
        'Competitive exam practice'
      ],
      expectedOutcomes: [
        '12th syllabus complete',
        'Advanced preparation',
        'Strong mock test performance'
      ]
    },
    {
      phase: 'Intensive Preparation',
      timeframe: 'Months 19-24',
      focus: 'Mock tests + Revision + JEE preparation',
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
        'Strong mock test scores',
        'JEE readiness'
      ],
      earlyAdvantageOpportunities: [
        'Advanced problem-solving',
        'Time management',
        'Exam strategy'
      ],
      expectedOutcomes: [
        'JEE Main readiness',
        'Target rank achievement',
        'College admission success'
      ]
    }
  ];
  
  return phases[phaseIndex] || phases[0];
}

/**
 * Calculate success probability
 */
function calculateSuccessProbability(
  roadmap: JEE11thLongTermRoadmap,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  signals: FinalSignals
): number {
  // Base probability (high because they have 2 years)
  let probability = 85;
  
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
 * Generate key insights
 */
function generateKeyInsights(
  roadmap: JEE11thLongTermRoadmap,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext
): string[] {
  const insights: string[] = [];
  
  insights.push(`You have ${context.timeContext.monthsUntilJEE} months until JEE - use this time wisely to build a strong foundation.`);
  
  // Foundation insight
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    insights.push('Your 10th foundation needs strengthening. Prioritize this in the first 6 months.');
  } else if (context.foundationContext.tenthBaseStrength === 'strong') {
    insights.push('You have a strong 10th foundation - use this advantage to excel in 11th and get ahead.');
  }
  
  // Progress insight
  if (context.progressContext.pace === 'ahead') {
    insights.push('You\'re ahead of schedule - consider starting 12th early to get an advantage.');
  } else if (context.progressContext.pace === 'behind') {
    insights.push('You\'re behind schedule - focus on high-priority chapters and accelerate learning.');
  }
  
  // Early advantage insight
  if (context.earlyAdvantageContext.advancementOpportunity === 'high') {
    insights.push('You have high potential for early advantage - plan to start 12th early.');
  }
  
  // Motivation insight
  if (psychology.motivationProfile.sustainability === 'low') {
    insights.push('Focus on building intrinsic motivation - it will sustain you through the long journey.');
  }
  
  return insights;
}

/**
 * Generate warning signs
 */
function generateWarningSigns(psychology: JEE11thPsychologyProfile, context: JEE11thContext): string[] {
  const signs: string[] = [];
  
  if (psychology.dedicationAssessment.consistency === 'low') {
    signs.push('Inconsistent study habits');
    signs.push('Missing daily study targets');
  }
  
  if (context.progressContext.pace === 'behind') {
    signs.push('Falling behind in 11th syllabus');
    signs.push('Not completing chapters on time');
  }
  
  if (psychology.motivationProfile.level === 'low') {
    signs.push('Losing motivation');
    signs.push('Lack of interest in learning');
  }
  
  if (context.foundationContext.tenthBaseStrength === 'weak' && context.progressContext.eleventhProgress > 50) {
    signs.push('Learning 11th without strengthening 10th foundation');
  }
  
  return signs;
}

/**
 * Generate support strategies
 */
function generateSupportStrategies(psychology: JEE11thPsychologyProfile, context: JEE11thContext): string[] {
  const strategies: string[] = [];
  
  strategies.push('Talk to parents about your progress and goals');
  strategies.push('Seek guidance from teachers or mentors');
  
  if (psychology.motivationProfile.sustainability === 'low') {
    strategies.push('Develop intrinsic motivation through interest in subjects');
    strategies.push('Set long-term goals and remind yourself regularly');
  }
  
  if (psychology.dedicationAssessment.consistency === 'low') {
    strategies.push('Use habit formation techniques (start small, be consistent)');
    strategies.push('Track your progress daily');
  }
  
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    strategies.push('Get help with 10th foundation building');
    strategies.push('Use online resources or coaching for foundation');
  }
  
  if (context.careerContext.clarityLevel === 'low') {
    strategies.push('Explore different branches through research');
    strategies.push('Talk to seniors about career paths');
  }
  
  return strategies;
}

/**
 * Main function: Generate JEE 11th long-term roadmap
 */
export function generateJEE11thLongTermRoadmap(
  finalSignals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext,
  foundationPlan: JEE11thFoundationPlan
): JEE11thLongTermRoadmap {
  const signals_typed = finalSignals.signalBands as any as Class11thJEESignalBands;
  
  // Current state
  const foundationStrength = signals_typed.tenthFoundationStrength || 50;
  const eleventhProgress = context.progressContext.eleventhProgress;
  const overallReadiness = Math.round((foundationStrength + eleventhProgress) / 2);
  
  // Target state (after 2 years)
  const targetFoundationStrength = Math.min(100, Math.round(foundationStrength + 30));
  const targetEleventhCompletion = 100;
  const targetTwelfthProgress = 80; // Complete 12th syllabus
  const targetJeeReadiness = Math.round((targetFoundationStrength + targetEleventhCompletion + targetTwelfthProgress) / 3);
  
  // Generate phases
  const phases: RoadmapPhase[] = [];
  for (let i = 0; i < 4; i++) {
    phases.push(calculatePhaseMilestones(i, foundationPlan, context, psychology));
  }
  
  // Early advantage path
  const earlyAdvantagePath = {
    opportunities: context.earlyAdvantageContext.strategies,
    timeline: context.earlyAdvantageContext.timeline,
    benefits: context.earlyAdvantageContext.benefits,
    prerequisites: [
      'Strong 10th foundation',
      'Complete 11th syllabus',
      'Good concept clarity'
    ]
  };
  
  // Build roadmap
  const roadmap: JEE11thLongTermRoadmap = {
    currentState: {
      foundationStrength: Math.round(foundationStrength),
      eleventhProgress,
      overallReadiness,
      emotionalState: psychology.motivationProfile.level
    },
    targetState: {
      foundationStrength: targetFoundationStrength,
      eleventhCompletion: targetEleventhCompletion,
      twelfthProgress: targetTwelfthProgress,
      jeeReadiness: targetJeeReadiness,
      realisticExpectation: context.timeContext.advantage === 'high'
        ? 'Highly achievable with consistent effort and smart planning'
        : 'Achievable with dedicated effort'
    },
    phases,
    earlyAdvantagePath,
    successProbability: 0,
    keyInsights: [],
    warningSigns: [],
    supportStrategies: []
  };
  
  // Calculate success probability
  roadmap.successProbability = calculateSuccessProbability(roadmap, psychology, context, finalSignals);
  
  // Generate insights, warning signs, support strategies
  roadmap.keyInsights = generateKeyInsights(roadmap, psychology, context);
  roadmap.warningSigns = generateWarningSigns(psychology, context);
  roadmap.supportStrategies = generateSupportStrategies(psychology, context);
  
  return roadmap;
}

