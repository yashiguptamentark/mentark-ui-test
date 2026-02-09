/**
 * JEE 12TH SUBJECT IMPROVEMENT PLAN
 * 
 * Generates detailed subject-wise improvement plans for JEE 12th students with:
 * - Board-JEE dual focus
 * - Chapter-level action items
 * - Syllabus overlap optimization
 * - Quick wins identification
 * - Time-efficient improvements
 */

import { FinalSignals } from '../types/signals';
import { JEE12thPsychologyProfile } from './jee12thPsychologyAnalyzer';
import { JEE12thContext } from './jee12thContextBuilder';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface ImprovementArea {
  area: string; // "Calculus", "Mechanics", "Organic Chemistry"
  currentLevel: string;
  targetLevel: string;
  actionItems: string[];
  timeRequired: string;
  expectedScoreImpact: number;
  boardOverlap: 'high' | 'medium' | 'low';
  confidenceBuilding: string;
}

export interface JEE12thSubjectPlan {
  currentScore: number;
  targetScore: number;
  improvementAreas: ImprovementArea[];
  priority: 'critical' | 'high' | 'medium';
  studyStrategy: string;
  boardJEEIntegration: string;
  improvementTimeline: {
    week1_2: string;
    week3_4: string;
    month2: string;
    month3: string;
  };
}

export interface QuickWin {
  chapter: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  currentScore: number;
  targetScore: number;
  timeRequired: string;
  expectedRankImprovement: string;
  boardOverlap: 'high' | 'medium' | 'low';
  confidenceBoost: string;
}

export interface JEE12thSubjectImprovementPlan {
  overallAssessment: {
    strongestSubject: 'Mathematics' | 'Physics' | 'Chemistry';
    weakestSubject: 'Mathematics' | 'Physics' | 'Chemistry';
    balanced: boolean;
    overallStrategy: string;
  };
  subjectPlans: {
    mathematics: JEE12thSubjectPlan;
    physics: JEE12thSubjectPlan;
    chemistry: JEE12thSubjectPlan;
  };
  quickWins: QuickWin[];
  boardJEEOptimization: {
    highOverlapChapters: string[];
    strategy: string;
  };
}

/**
 * Common improvement areas by subject (simplified - would use chapter analysis)
 */
const COMMON_AREAS: Record<'Mathematics' | 'Physics' | 'Chemistry', string[]> = {
  Mathematics: ['Calculus', 'Coordinate Geometry', 'Algebra', 'Trigonometry', 'Probability'],
  Physics: ['Mechanics', 'Electromagnetism', 'Optics', 'Thermodynamics', 'Waves'],
  Chemistry: ['Organic Chemistry', 'Physical Chemistry', 'Inorganic Chemistry', 'Chemical Bonding', 'Equilibrium']
};

/**
 * Generate subject plan
 */
function generateSubjectPlan(
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  currentScore: number,
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): JEE12thSubjectPlan {
  const targetScore = Math.min(100, currentScore + 25);
  
  // Improvement areas (simplified - would use chapter analysis)
  const improvementAreas: ImprovementArea[] = [];
  const areas = COMMON_AREAS[subject].slice(0, 4);
  
  for (const area of areas) {
    const currentLevel = currentScore < 40 ? `Weak (${Math.round(currentScore)}%)` :
                        currentScore < 60 ? `Moderate (${Math.round(currentScore)}%)` :
                        `Fair (${Math.round(currentScore)}%)`;
    
    const targetLevel = `Strong (${Math.min(100, Math.round(currentScore + 30))}%)`;
    
    // Determine board overlap
    let boardOverlap: 'high' | 'medium' | 'low' = 'medium';
    if (area.includes('Mechanics') || area.includes('Calculus') || area.includes('Organic')) {
      boardOverlap = 'high';
    }
    
    improvementAreas.push({
      area,
      currentLevel,
      targetLevel,
      actionItems: generateActionItems(area, subject, psychology, boardOverlap),
      timeRequired: boardOverlap === 'high' ? '2 weeks' : '3 weeks',
      expectedScoreImpact: boardOverlap === 'high' ? 5 : 4,
      boardOverlap,
      confidenceBuilding: `Improving ${area} will strengthen both board and JEE preparation.`
    });
  }
  
  // Priority
  let priority: 'critical' | 'high' | 'medium' = 'medium';
  if (currentScore < 40) {
    priority = 'critical';
  } else if (currentScore < 60) {
    priority = 'high';
  }
  
  // Study strategy
  let studyStrategy = '';
  if (subject === 'Mathematics') {
    studyStrategy = 'Focus on board fundamentals + JEE problem practice. Use board preparation to strengthen JEE concepts.';
  } else if (subject === 'Physics') {
    studyStrategy = 'Balance board concepts with JEE numerical practice. Leverage syllabus overlap.';
  } else {
    studyStrategy = 'Board reactions + JEE mechanism practice. Systematic approach to organic chemistry.';
  }
  
  // Board-JEE integration
  const boardJEEIntegration = 'Use board preparation to strengthen JEE fundamentals. Practice JEE-specific problems separately.';
  
  // Improvement timeline
  const improvementTimeline = {
    week1_2: `Foundation: Review board concepts, solve easy-medium problems (${improvementAreas.slice(0, 2).map(a => a.area).join(', ')})`,
    week3_4: `Building: Practice medium problems, identify weak areas (${improvementAreas.slice(2, 4).map(a => a.area).join(', ') || 'Continue foundation topics'})`,
    month2: `Strengthening: Focus on high-overlap chapters, practice time-bound problems`,
    month3: `Mastery: Advanced problems, previous year questions, mock test analysis`
  };
  
  return {
    currentScore: Math.round(currentScore),
    targetScore: Math.round(targetScore),
    improvementAreas: improvementAreas.slice(0, 5),
    priority,
    studyStrategy,
    boardJEEIntegration,
    improvementTimeline
  };
}

/**
 * Generate action items
 */
function generateActionItems(
  area: string,
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  psychology: JEE12thPsychologyProfile,
  boardOverlap: 'high' | 'medium' | 'low'
): string[] {
  const items: string[] = [];
  
  if (boardOverlap === 'high') {
    items.push(`Start with board concepts: Review ${area} fundamentals from board syllabus`);
    items.push(`Solve board-style problems for concept clarity`);
    items.push(`Then practice JEE-level problems for speed and accuracy`);
  } else {
    items.push(`Review ${area} concepts from JEE perspective`);
    items.push(`Solve JEE-level problems with time constraints`);
    items.push(`Practice previous year questions`);
  }
  
  if (psychology.emotionalState.confidenceLevel === 'low') {
    items.push('Start with easier problems to build confidence');
  }
  
  return items;
}

/**
 * Identify quick wins
 */
function identifyQuickWins(
  signals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): QuickWin[] {
  // Quick wins: High board overlap, easy to improve
  const quickWins: QuickWin[] = [
    {
      chapter: 'Basic Mechanics',
      subject: 'Physics',
      currentScore: 50,
      targetScore: 75,
      timeRequired: '2 weeks',
      expectedRankImprovement: '5k-10k ranks',
      boardOverlap: 'high',
      confidenceBoost: 'High board overlap - study once, benefit twice. Quick confidence boost.'
    },
    {
      chapter: 'Calculus Basics',
      subject: 'Mathematics',
      currentScore: 50,
      targetScore: 75,
      timeRequired: '2 weeks',
      expectedRankImprovement: '5k-10k ranks',
      boardOverlap: 'high',
      confidenceBoost: 'Fundamental for both board and JEE. High impact improvement.'
    },
    {
      chapter: 'Organic Reactions',
      subject: 'Chemistry',
      currentScore: 50,
      targetScore: 75,
      timeRequired: '2 weeks',
      expectedRankImprovement: '5k-10k ranks',
      boardOverlap: 'high',
      confidenceBoost: 'Board reactions strengthen JEE mechanism understanding.'
    }
  ];
  
  return quickWins.slice(0, 3);
}

/**
 * Main function: Generate JEE 12th subject improvement plan
 */
export function generateJEE12thSubjectImprovementPlan(
  finalSignals: FinalSignals,
  psychology: JEE12thPsychologyProfile,
  context: JEE12thContext
): JEE12thSubjectImprovementPlan {
  const subjectScores = calculateJEESubjectScores(finalSignals);
  const mathScore = subjectScores.Mathematics || 50;
  const physicsScore = subjectScores.Physics || 50;
  const chemistryScore = subjectScores.Chemistry || 50;
  
  // Identify strongest and weakest
  const scores = [
    { subject: 'Mathematics' as const, score: mathScore },
    { subject: 'Physics' as const, score: physicsScore },
    { subject: 'Chemistry' as const, score: chemistryScore }
  ];
  scores.sort((a, b) => b.score - a.score);
  const strongestSubject = scores[0].subject;
  const weakestSubject = scores[2].subject;
  const balanced = scores[0].score - scores[2].score < 20;
  
  // Generate subject plans
  const mathematicsPlan = generateSubjectPlan('Mathematics', mathScore, finalSignals, psychology, context);
  const physicsPlan = generateSubjectPlan('Physics', physicsScore, finalSignals, psychology, context);
  const chemistryPlan = generateSubjectPlan('Chemistry', chemistryScore, finalSignals, psychology, context);
  
  // Identify quick wins
  const quickWins = identifyQuickWins(finalSignals, psychology, context);
  
  // Board-JEE optimization
  const boardJEEOptimization = {
    highOverlapChapters: context.boardJEEBalance.syllabusOverlap.highOverlapChapters,
    strategy: context.boardJEEBalance.syllabusOverlap.optimizationStrategy
  };
  
  // Overall strategy
  let overallStrategy = '';
  if (balanced) {
    overallStrategy = 'Your subjects are relatively balanced. Focus on improving all three subjects simultaneously, leveraging board-JEE overlap.';
  } else {
    overallStrategy = `Your strongest subject is ${strongestSubject} and weakest is ${weakestSubject}. ` +
      `Focus on improving ${weakestSubject} while maintaining ${strongestSubject}. ` +
      `Use board preparation to strengthen JEE fundamentals.`;
  }
  
  if (psychology.psychologicalBarriers.boardJEEBalanceConfusion) {
    overallStrategy += ' Prioritize high-overlap chapters to maximize efficiency.';
  }
  
  return {
    overallAssessment: {
      strongestSubject,
      weakestSubject,
      balanced,
      overallStrategy
    },
    subjectPlans: {
      mathematics: mathematicsPlan,
      physics: physicsPlan,
      chemistry: chemistryPlan
    },
    quickWins,
    boardJEEOptimization
  };
}


