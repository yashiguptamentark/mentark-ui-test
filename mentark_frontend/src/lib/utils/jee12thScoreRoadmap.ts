/**
 * JEE 12TH SCORE IMPROVEMENT ROADMAP
 * 
 * Generates timeline-based roadmap for score and rank improvement with:
 * - Board-JEE balance considerations
 * - Phase-based approach (pre-board, post-board)
 * - Time constraints awareness
 * - Career clarity integration
 */

import { FinalSignals } from '../types/signals';
import { JEE12thPsychologyProfile } from './jee12thPsychologyAnalyzer';
import { JEE12thContext } from './jee12thContextBuilder';
import { JEE12thSubjectImprovementPlan } from './jee12thSubjectImprovementPlan';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface RoadmapMilestone {
  milestone: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  expectedScoreImprovement: number;
  timeRequired: string;
  boardJEEFocus: 'board' | 'jee' | 'balanced';
  confidenceImpact: string;
}

export interface RoadmapPhase {
  phase: string; // "Pre-Board: Month 1-2" or "Post-Board: Month 3-6"
  focus: string;
  emotionalGoal: string;
  milestones: RoadmapMilestone[];
  cumulativeScore: number;
  cumulativeRank: string;
  boardJEEBalance: string;
  motivationTips: string[];
}

export interface JEE12thScoreImprovementRoadmap {
  currentState: {
    score: number; // JEE Main: 0-300
    rank: string;
    subjectBreakdown: {
      mathematics: number;
      physics: number;
      chemistry: number;
    };
    emotionalState: string;
  };
  targetState: {
    score: number;
    rank: string;
    subjectBreakdown: {
      mathematics: number;
      physics: number;
      chemistry: number;
    };
    realisticExpectation: string;
  };
  timeline: {
    totalMonths: number;
    phases: RoadmapPhase[];
  };
  successProbability: number;
  keyInsights: string[];
  warningSigns: string[];
  supportStrategies: string[];
}

/**
 * Score to Rank mapping (JEE Main: 0-300)
 */
function scoreToRank(score: number): string {
  if (score >= 280) return '1-100';
  if (score >= 260) return '100-1,000';
  if (score >= 240) return '1,000-5,000';
  if (score >= 220) return '5,000-10,000';
  if (score >= 200) return '10,000-25,000';
  if (score >= 180) return '25,000-50,000';
  if (score >= 160) return '50,000-1,00,000';
  if (score >= 140) return '1,00,000-2,00,000';
  if (score >= 120) return '2,00,000-3,00,000';
  if (score >= 100) return '3,00,000-5,00,000';
  return '5,00,000+';
}

/**
 * Calculate phase milestones
 */
function calculatePhaseMilestones(
  phase: string,
  subjectPlans: JEE12thSubjectImprovementPlan,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  phaseIndex: number,
  isPreBoard: boolean
): RoadmapMilestone[] {
  const milestones: RoadmapMilestone[] = [];
  
  // Extract improvement areas
  const allImprovementAreas = [
    ...subjectPlans.subjectPlans.mathematics.improvementAreas.slice(0, 2),
    ...subjectPlans.subjectPlans.physics.improvementAreas.slice(0, 2),
    ...subjectPlans.subjectPlans.chemistry.improvementAreas.slice(0, 2)
  ];
  
  // Distribute across phases
  const startIndex = phaseIndex * 2;
  const phaseAreas = allImprovementAreas.slice(startIndex, startIndex + 2);
  
  for (const area of phaseAreas) {
    // Determine subject
    let subject: 'Mathematics' | 'Physics' | 'Chemistry' = 'Mathematics';
    if (area.area.includes('Mechanics') || area.area.includes('Electro') || area.area.includes('Optics')) {
      subject = 'Physics';
    } else if (area.area.includes('Organic') || area.area.includes('Reaction') || area.area.includes('Compound')) {
      subject = 'Chemistry';
    }
    
    // Determine board-JEE focus
    let boardJEEFocus: 'board' | 'jee' | 'balanced' = 'balanced';
    if (isPreBoard) {
      boardJEEFocus = area.boardOverlap === 'high' ? 'board' : 'balanced';
    } else {
      boardJEEFocus = 'jee';
    }
    
    milestones.push({
      milestone: `Improve ${area.area} from ${area.currentLevel} to ${area.targetLevel}`,
      subject,
      expectedScoreImprovement: area.expectedScoreImpact,
      timeRequired: area.timeRequired,
      boardJEEFocus,
      confidenceImpact: area.confidenceBuilding
    });
  }
  
  // Add quick wins in early phases
  if (phaseIndex === 0 && subjectPlans.quickWins.length > 0) {
    const quickWin = subjectPlans.quickWins[0];
    milestones.unshift({
      milestone: `Quick win: Master ${quickWin.chapter}`,
      subject: quickWin.subject,
      expectedScoreImprovement: quickWin.targetScore - quickWin.currentScore,
      timeRequired: quickWin.timeRequired,
      boardJEEFocus: quickWin.boardOverlap === 'high' ? 'board' : 'balanced',
      confidenceImpact: quickWin.confidenceBoost
    });
  }
  
  return milestones;
}

/**
 * Generate motivation tips
 */
function generateMotivationTips(
  phase: RoadmapPhase,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  phaseIndex: number,
  isPreBoard: boolean
): string[] {
  const tips: string[] = [];
  
  if (isPreBoard) {
    // Pre-board phase
    tips.push('Focus on board preparation while maintaining JEE practice');
    tips.push('Use board preparation to strengthen JEE fundamentals');
    tips.push('Leverage syllabus overlap - study once, benefit twice');
    if (context.timeConstraints.monthsUntilBoard <= 2) {
      tips.push('Board exams are approaching - prioritize board preparation');
    }
  } else {
    // Post-board phase
    tips.push('Board exams are done - now focus intensively on JEE');
    tips.push('You have time to improve - use it strategically');
    tips.push('Focus on JEE-specific problem-solving and speed');
  }
  
  if (psychology.psychologicalBarriers.burnoutRisk) {
    tips.push('Take regular breaks - avoid burnout');
  }
  
  if (psychology.psychologicalBarriers.timeManagementStress) {
    tips.push('Focus on time management - it\'s a skill you can develop');
  }
  
  return tips;
}

/**
 * Calculate success probability
 */
function calculateSuccessProbability(
  roadmap: JEE12thScoreImprovementRoadmap,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  signals: FinalSignals
): number {
  const scoreGap = roadmap.targetState.score - roadmap.currentState.score;
  const improvementNeeded = scoreGap / (300 - roadmap.currentState.score);
  
  // Base probability
  let probability = 100 - (improvementNeeded * 100);
  
  // Adjust for time constraints
  if (context.timeConstraints.timePressure === 'high') {
    probability *= 0.8;
  } else if (context.timeConstraints.timePressure === 'low') {
    probability *= 1.1;
  }
  
  // Adjust for board-JEE balance
  if (context.boardJEEBalance.currentSplit.balance === 'balanced') {
    probability *= 1.1;
  } else {
    probability *= 0.9;
  }
  
  // Adjust for clarity
  if (psychology.emotionalState.clarityLevel === 'high') {
    probability *= 1.1;
  } else if (psychology.emotionalState.clarityLevel === 'low') {
    probability *= 0.9;
  }
  
  return Math.min(95, Math.max(10, Math.round(probability)));
}

/**
 * Generate key insights
 */
function generateKeyInsights(
  roadmap: JEE12thScoreImprovementRoadmap,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  subjectPlans: JEE12thSubjectImprovementPlan
): string[] {
  const insights: string[] = [];
  
  const scoreGap = roadmap.targetState.score - roadmap.currentState.score;
  insights.push(`You need to improve by ${Math.round(scoreGap)} marks (${Math.round((scoreGap / 300) * 100)}%) to reach your target rank.`);
  
  // Board-JEE balance insight
  if (context.boardJEEBalance.currentSplit.balance !== 'balanced') {
    insights.push(`Adjust your board-JEE balance: ${context.boardJEEBalance.recommendedSplit.rationale}`);
  }
  
  // Quick wins insight
  if (subjectPlans.quickWins.length > 0) {
    insights.push(`You have ${subjectPlans.quickWins.length} quick wins available - start with these to build confidence.`);
  }
  
  // Time constraint insight
  if (context.timeConstraints.timePressure === 'high') {
    insights.push('Time is limited. Focus on high-overlap chapters and quick wins.');
  }
  
  // Clarity insight
  if (psychology.emotionalState.clarityLevel === 'low') {
    insights.push('Career clarity will come with time. Focus on maximizing your options through strong performance.');
  }
  
  return insights;
}

/**
 * Generate warning signs
 */
function generateWarningSigns(psychology: JEE12thPsychologyProfile, context: JEE12thContext): string[] {
  const signs: string[] = [];
  
  if (psychology.psychologicalBarriers.burnoutRisk) {
    signs.push('Feeling exhausted or demotivated for multiple days');
    signs.push('Unable to focus or retain information');
  }
  
  if (psychology.psychologicalBarriers.timeManagementStress) {
    signs.push('Constantly feeling behind schedule');
    signs.push('Unable to complete daily study targets');
  }
  
  if (context.timeConstraints.timePressure === 'high') {
    signs.push('Neglecting either board or JEE preparation');
  }
  
  signs.push('Score not improving despite consistent effort');
  signs.push('Missing mock tests or avoiding practice');
  
  return signs;
}

/**
 * Generate support strategies
 */
function generateSupportStrategies(psychology: JEE12thPsychologyProfile, context: JEE12thContext): string[] {
  const strategies: string[] = [];
  
  strategies.push('Talk to parents about your progress and challenges');
  strategies.push('Seek guidance from teachers or mentors');
  
  if (psychology.psychologicalBarriers.careerClarityLack) {
    strategies.push('Explore career options through research and discussions');
    strategies.push('Talk to seniors about different branches and colleges');
  }
  
  if (psychology.psychologicalBarriers.timeManagementStress) {
    strategies.push('Use time management tools and techniques');
    strategies.push('Create a structured daily schedule');
  }
  
  if (context.timeConstraints.timePressure === 'high') {
    strategies.push('Prioritize high-overlap chapters to maximize efficiency');
    strategies.push('Focus on quick wins to build momentum');
  }
  
  return strategies;
}

/**
 * Main function: Generate JEE 12th score improvement roadmap
 */
export function generateJEE12thScoreRoadmap(
  finalSignals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext,
  subjectPlans: JEE12thSubjectImprovementPlan
): JEE12thScoreImprovementRoadmap {
  const signals_typed = finalSignals.signalBands as any;
  
  // Current state (estimate from signals)
  const academic = signals_typed.academic || 50;
  const currentScore = Math.round((academic / 100) * 200); // Estimate: 0-300
  const currentRank = scoreToRank(currentScore);
  const subjectScores = calculateJEESubjectScores(finalSignals);
  
  // Target state (improve by 30-40%)
  const targetScore = Math.min(300, Math.round(currentScore * 1.35));
  const targetRank = scoreToRank(targetScore);
  
  // Subject breakdown
  const scoreImprovement = targetScore - currentScore;
  const subjectBreakdown = {
    mathematics: Math.round((subjectScores.Mathematics / 100) * 100 + (scoreImprovement * 0.4)),
    physics: Math.round((subjectScores.Physics / 100) * 100 + (scoreImprovement * 0.35)),
    chemistry: Math.round((subjectScores.Chemistry / 100) * 100 + (scoreImprovement * 0.25))
  };
  
  // Generate phases (pre-board and post-board)
  const monthsUntilBoard = context.timeConstraints.monthsUntilBoard;
  const monthsUntilJEE = context.timeConstraints.monthsUntilJEE;
  const totalMonths = monthsUntilJEE;
  
  const phases: RoadmapPhase[] = [];
  let cumulativeScore = currentScore;
  
  // Pre-board phase(s)
  if (monthsUntilBoard > 0) {
    const preBoardMonths = Math.min(monthsUntilBoard, 3);
    for (let i = 0; i < preBoardMonths; i++) {
      const phaseStartMonth = i + 1;
      const phaseName = `Pre-Board: Month ${phaseStartMonth}`;
      
      const milestones = calculatePhaseMilestones(phaseName, subjectPlans, psychology, context, i, true);
      const phaseImprovement = milestones.reduce((sum, m) => sum + m.expectedScoreImprovement, 0);
      cumulativeScore += phaseImprovement;
      
      const motivationTips = generateMotivationTips(
        { phase: phaseName, focus: '', emotionalGoal: '', milestones: [], cumulativeScore: 0, cumulativeRank: '', boardJEEBalance: '', motivationTips: [] },
        psychology,
        context,
        i,
        true
      );
      
      phases.push({
        phase: phaseName,
        focus: 'Board preparation + JEE practice (balanced)',
        emotionalGoal: 'Maintain balance, build confidence through quick wins',
        milestones,
        cumulativeScore: Math.round(cumulativeScore),
        cumulativeRank: scoreToRank(cumulativeScore),
        boardJEEBalance: `Board: ${context.boardJEEBalance.recommendedSplit.boardFocus}% | JEE: ${context.boardJEEBalance.recommendedSplit.jeeFocus}%`,
        motivationTips
      });
    }
  }
  
  // Post-board phase(s)
  const postBoardMonths = totalMonths - monthsUntilBoard;
  if (postBoardMonths > 0) {
    for (let i = 0; i < Math.min(postBoardMonths, 3); i++) {
      const phaseStartMonth = monthsUntilBoard + i + 1;
      const phaseName = `Post-Board: Month ${phaseStartMonth}`;
      
      const milestones = calculatePhaseMilestones(phaseName, subjectPlans, psychology, context, i, false);
      const phaseImprovement = milestones.reduce((sum, m) => sum + m.expectedScoreImprovement, 0);
      cumulativeScore += phaseImprovement;
      
      const motivationTips = generateMotivationTips(
        { phase: phaseName, focus: '', emotionalGoal: '', milestones: [], cumulativeScore: 0, cumulativeRank: '', boardJEEBalance: '', motivationTips: [] },
        psychology,
        context,
        i,
        false
      );
      
      phases.push({
        phase: phaseName,
        focus: 'Intensive JEE preparation',
        emotionalGoal: 'Maintain momentum, push for rank improvement',
        milestones,
        cumulativeScore: Math.round(cumulativeScore),
        cumulativeRank: scoreToRank(cumulativeScore),
        boardJEEBalance: 'JEE: 100% (post-board focus)',
        motivationTips
      });
    }
  }
  
  // Build roadmap
  const roadmap: JEE12thScoreImprovementRoadmap = {
    currentState: {
      score: Math.round(currentScore),
      rank: currentRank,
      subjectBreakdown: {
        mathematics: Math.round((subjectScores.Mathematics / 100) * 100),
        physics: Math.round((subjectScores.Physics / 100) * 100),
        chemistry: Math.round((subjectScores.Chemistry / 100) * 100)
      },
      emotionalState: psychology.emotionalState.stressLevel
    },
    targetState: {
      score: Math.round(targetScore),
      rank: targetRank,
      subjectBreakdown,
      realisticExpectation: context.timeConstraints.timePressure === 'high'
        ? 'Achievable with strategic focus and time optimization'
        : 'Highly achievable with consistent effort and smart planning'
    },
    timeline: {
      totalMonths,
      phases
    },
    successProbability: 0,
    keyInsights: [],
    warningSigns: [],
    supportStrategies: []
  };
  
  // Calculate success probability
  roadmap.successProbability = calculateSuccessProbability(roadmap, psychology, context, finalSignals);
  
  // Generate insights, warning signs, support strategies
  roadmap.keyInsights = generateKeyInsights(roadmap, psychology, context, subjectPlans);
  roadmap.warningSigns = generateWarningSigns(psychology, context);
  roadmap.supportStrategies = generateSupportStrategies(psychology, context);
  
  return roadmap;
}


