/**
 * JEE 12TH CONTEXT BUILDER
 * 
 * Builds context awareness for JEE 12th students, including:
 * - Board exam pressure and dual preparation challenges
 * - Time constraints (board exams + JEE preparation)
 * - Syllabus overlap optimization
 * - Career clarity needs (branch selection, college targeting)
 * - Parental expectations (first attempt, high stakes)
 * - Peer comparison and competitive environment
 */

import { FinalSignals } from '../types/signals';
import { JEE12thPsychologyProfile } from './jee12thPsychologyAnalyzer';

export interface BoardJEEBalance {
  currentSplit: {
    boardFocus: number; // 0-100: Percentage focus on board exams
    jeeFocus: number; // 0-100: Percentage focus on JEE
    balance: 'board_heavy' | 'balanced' | 'jee_heavy';
  };
  recommendedSplit: {
    boardFocus: number;
    jeeFocus: number;
    rationale: string;
  };
  syllabusOverlap: {
    highOverlapChapters: string[];
    boardOnlyChapters: string[];
    jeeOnlyChapters: string[];
    optimizationStrategy: string;
  };
}

export interface TimeConstraints {
  monthsUntilBoard: number;
  monthsUntilJEE: number;
  availableStudyHours: number; // Per day
  timePressure: 'low' | 'moderate' | 'high';
  criticalPeriods: Array<{
    period: string;
    focus: string;
    priority: 'board' | 'jee' | 'balanced';
  }>;
}

export interface CareerClarityContext {
  clarityLevel: 'low' | 'moderate' | 'high';
  branchInterest: {
    hasPreference: boolean;
    preferredBranches: string[];
    uncertainty: string[];
  };
  collegeTargeting: {
    tier1: boolean; // IITs
    tier2: boolean; // NITs, IIITs
    tier3: boolean; // State colleges
    clarity: 'low' | 'moderate' | 'high';
  };
  guidanceNeeds: string[];
}

export interface JEE12thContext {
  boardJEEBalance: BoardJEEBalance;
  timeConstraints: TimeConstraints;
  careerClarity: CareerClarityContext;
  parentalExpectations: {
    pressureLevel: 'low' | 'moderate' | 'high';
    expectations: string[];
    communicationNeeds: string[];
  };
  peerContext: {
    comparisonLevel: 'low' | 'moderate' | 'high';
    competitiveEnvironment: 'low' | 'moderate' | 'high';
  };
  guidanceMessages: {
    boardJEEBalance: string[];
    timeManagement: string[];
    careerGuidance: string[];
    stressManagement: string[];
  };
}

/**
 * Assess board-JEE balance
 */
function assessBoardJEEBalance(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile
): BoardJEEBalance {
  // Extract board-JEE balance from signals if available
  const signals_typed = signals.signalBands as any;
  const boardJEEBalanceSignal = signals_typed.boardJEEBalance || 50; // 0-100, 50 = balanced
  
  // Current split
  let boardFocus = 50;
  let jeeFocus = 50;
  let balance: 'board_heavy' | 'balanced' | 'jee_heavy' = 'balanced';
  
  if (boardJEEBalanceSignal < 40) {
    // Too much board focus
    boardFocus = 70;
    jeeFocus = 30;
    balance = 'board_heavy';
  } else if (boardJEEBalanceSignal > 60) {
    // Too much JEE focus
    boardFocus = 30;
    jeeFocus = 70;
    balance = 'jee_heavy';
  } else {
    boardFocus = 50;
    jeeFocus = 50;
    balance = 'balanced';
  }
  
  // Recommended split (adjust based on time until exams)
  const monthsUntilBoard = 3; // Approximate
  const monthsUntilJEE = 6; // Approximate
  
  let recommendedBoardFocus = 50;
  let recommendedJEEFocus = 50;
  let rationale = '';
  
  if (monthsUntilBoard <= 2) {
    // Board exams approaching - shift focus
    recommendedBoardFocus = 60;
    recommendedJEEFocus = 40;
    rationale = 'Board exams are approaching. Focus more on board preparation while maintaining JEE practice.';
  } else if (monthsUntilBoard > 4) {
    // Board exams far - focus on JEE
    recommendedBoardFocus = 40;
    recommendedJEEFocus = 60;
    rationale = 'Board exams are still far. Focus more on JEE preparation while covering board syllabus.';
  } else {
    // Balanced period
    recommendedBoardFocus = 50;
    recommendedJEEFocus = 50;
    rationale = 'Maintain balanced focus on both board and JEE preparation.';
  }
  
  // Syllabus overlap (simplified - would need chapter database)
  const highOverlapChapters = [
    'Mechanics (Physics)',
    'Calculus (Mathematics)',
    'Organic Chemistry Basics',
    'Thermodynamics (Physics & Chemistry)'
  ];
  
  const boardOnlyChapters = [
    'Some board-specific topics',
    'Descriptive questions format'
  ];
  
  const jeeOnlyChapters = [
    'Advanced problem-solving techniques',
    'JEE-specific numerical patterns',
    'Time-bound problem solving'
  ];
  
  const optimizationStrategy = 'Focus on high-overlap chapters first. Use board preparation to strengthen JEE fundamentals. Practice JEE-specific problems separately.';
  
  return {
    currentSplit: {
      boardFocus,
      jeeFocus,
      balance
    },
    recommendedSplit: {
      boardFocus: recommendedBoardFocus,
      jeeFocus: recommendedJEEFocus,
      rationale
    },
    syllabusOverlap: {
      highOverlapChapters,
      boardOnlyChapters,
      jeeOnlyChapters,
      optimizationStrategy
    }
  };
}

/**
 * Assess time constraints
 */
function assessTimeConstraints(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile
): TimeConstraints {
  const signals_typed = signals.signalBands as any;
  const dailyHours = signals_typed.dailyStudyHours || 6;
  
  // Approximate months until exams (would be calculated from current date)
  const monthsUntilBoard = 3;
  const monthsUntilJEE = 6;
  
  // Time pressure
  let timePressure: 'low' | 'moderate' | 'high' = 'moderate';
  if (dailyHours < 4 || monthsUntilBoard < 2) {
    timePressure = 'high';
  } else if (dailyHours > 8 && monthsUntilBoard > 4) {
    timePressure = 'low';
  }
  
  // Critical periods
  const criticalPeriods: Array<{ period: string; focus: string; priority: 'board' | 'jee' | 'balanced' }> = [];
  
  if (monthsUntilBoard <= 2) {
    criticalPeriods.push({
      period: 'Next 2 months',
      focus: 'Board exam preparation + JEE practice',
      priority: 'board'
    });
  }
  
  if (monthsUntilBoard <= 1) {
    criticalPeriods.push({
      period: 'Final month before boards',
      focus: 'Board exam focus, minimal JEE practice',
      priority: 'board'
    });
  }
  
  if (monthsUntilJEE <= 3 && monthsUntilBoard > 1) {
    criticalPeriods.push({
      period: 'Post-board period',
      focus: 'Intensive JEE preparation',
      priority: 'jee'
    });
  }
  
  return {
    monthsUntilBoard,
    monthsUntilJEE,
    availableStudyHours: dailyHours,
    timePressure,
    criticalPeriods
  };
}

/**
 * Assess career clarity
 */
function assessCareerClarity(
  psychology: JEE12thPsychologyProfile,
  signals: FinalSignals
): CareerClarityContext {
  const clarityLevel = psychology.indianContextAwareness.careerClarity;
  
  // Branch interest (would be extracted from responses)
  const branchInterest = {
    hasPreference: clarityLevel !== 'low',
    preferredBranches: clarityLevel === 'high' ? ['Computer Science', 'Mechanical', 'Electrical'] : [],
    uncertainty: clarityLevel === 'low' ? ['Not sure which branch', 'Need to explore options'] : []
  };
  
  // College targeting
  const academic = signals.signalBands.academic || 50;
  const collegeTargeting = {
    tier1: academic > 70, // IITs
    tier2: academic > 50, // NITs, IIITs
    tier3: academic > 30, // State colleges
    clarity: clarityLevel
  };
  
  // Guidance needs
  const guidanceNeeds: string[] = [];
  if (clarityLevel === 'low') {
    guidanceNeeds.push('Branch selection guidance');
    guidanceNeeds.push('Career path exploration');
    guidanceNeeds.push('College targeting strategy');
  } else if (clarityLevel === 'moderate') {
    guidanceNeeds.push('Branch-specific preparation focus');
    guidanceNeeds.push('College selection refinement');
  }
  
  return {
    clarityLevel,
    branchInterest,
    collegeTargeting,
    guidanceNeeds
  };
}

/**
 * Generate guidance messages
 */
function generateGuidanceMessages(context: Omit<JEE12thContext, 'guidanceMessages'>): JEE12thContext['guidanceMessages'] {
  const boardJEEBalance: string[] = [];
  const timeManagement: string[] = [];
  const careerGuidance: string[] = [];
  const stressManagement: string[] = [];
  
  // Board-JEE balance guidance
  if (context.boardJEEBalance.currentSplit.balance === 'board_heavy') {
    boardJEEBalance.push('You\'re focusing too much on board exams. Allocate more time to JEE preparation.');
    boardJEEBalance.push('Use board preparation to strengthen JEE fundamentals - they overlap significantly.');
  } else if (context.boardJEEBalance.currentSplit.balance === 'jee_heavy') {
    boardJEEBalance.push('You\'re focusing too much on JEE. Don\'t neglect board exams - they matter too.');
    boardJEEBalance.push('Balance is key - board exam performance affects college admissions.');
  } else {
    boardJEEBalance.push('Good balance! Maintain this split and adjust as exams approach.');
  }
  
  // Time management guidance
  if (context.timeConstraints.timePressure === 'high') {
    timeManagement.push('Time is limited. Prioritize high-weightage chapters and quick wins.');
    timeManagement.push('Use time-blocking: Allocate specific hours for board and JEE preparation.');
  } else {
    timeManagement.push('You have reasonable time. Use it strategically to build strong foundations.');
  }
  
  // Career guidance
  if (context.careerClarity.clarityLevel === 'low') {
    careerGuidance.push('It\'s okay to be unclear about career paths. Focus on maximizing your options through strong performance.');
    careerGuidance.push('Explore different branches through research and discussions with seniors/professors.');
  } else if (context.careerClarity.clarityLevel === 'moderate') {
    careerGuidance.push('You have some clarity. Refine your understanding and align your preparation accordingly.');
  }
  
  // Stress management
  if (context.timeConstraints.timePressure === 'high') {
    stressManagement.push('High time pressure is normal in 12th. Focus on what you can control - daily effort and strategy.');
    stressManagement.push('Take regular breaks to avoid burnout. Quality over quantity.');
  }
  
  return {
    boardJEEBalance,
    timeManagement,
    careerGuidance,
    stressManagement
  };
}

/**
 * Main function: Build JEE 12th context
 */
export function buildJEE12thContext(
  finalSignals: FinalSignals,
  psychology: JEE12thPsychologyProfile
): JEE12thContext {
  // Assess components
  const boardJEEBalance = assessBoardJEEBalance(finalSignals, psychology);
  const timeConstraints = assessTimeConstraints(finalSignals, psychology);
  const careerClarity = assessCareerClarity(psychology, finalSignals);
  
  // Parental expectations
  const parentalExpectations = {
    pressureLevel: psychology.indianContextAwareness.parentalExpectations,
    expectations: psychology.indianContextAwareness.parentalExpectations === 'high' 
      ? ['High rank expectation (top 10,000)', 'IIT/NIT admission', 'Strong performance in both board and JEE']
      : ['Good performance', 'Best effort'],
    communicationNeeds: psychology.indianContextAwareness.parentalExpectations === 'high'
      ? ['Regular progress updates', 'Realistic expectation setting']
      : ['Periodic progress sharing']
  };
  
  // Peer context
  const peerContext = {
    comparisonLevel: psychology.indianContextAwareness.peerComparison,
    competitiveEnvironment: psychology.indianContextAwareness.peerComparison as 'low' | 'moderate' | 'high'
  };
  
  // Build partial context
  const partialContext: Omit<JEE12thContext, 'guidanceMessages'> = {
    boardJEEBalance,
    timeConstraints,
    careerClarity,
    parentalExpectations,
    peerContext
  };
  
  // Generate guidance messages
  const guidanceMessages = generateGuidanceMessages(partialContext);
  
  return {
    ...partialContext,
    guidanceMessages
  };
}


