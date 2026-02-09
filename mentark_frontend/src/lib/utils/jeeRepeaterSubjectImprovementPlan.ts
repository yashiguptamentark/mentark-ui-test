/**
 * JEE REPEATER SUBJECT IMPROVEMENT PLAN
 * 
 * Generates detailed subject-wise improvement plans for JEE repeaters with:
 * - Psychology-aware messaging (confidence building)
 * - Chapter-level action items
 * - Common repeater mistakes
 * - Improvement timelines
 * - Quick wins identification
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';
import { RepeaterPsychologyProfile } from './jeeRepeaterPsychologyAnalyzer';
import { JEEChapterAnalysis, analyzeJEERepeaterChapters, getTopPriorityJEERepeaterChapters } from './jeeRepeaterChapterAnalysis';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface ImprovementArea {
  area: string; // "Calculus", "Mechanics", "Organic Chemistry"
  currentLevel: string; // "Weak (40%)", "Moderate (60%)"
  targetLevel: string; // "Strong (80%)"
  actionItems: string[];
  timeRequired: string;
  expectedScoreImpact: number; // Marks improvement
  confidenceBuilding: string; // How this improvement builds confidence
}

export interface RepeaterSubjectPlan {
  currentScore: number; // 0-100
  targetScore: number;
  improvementAreas: ImprovementArea[];
  priority: 'critical' | 'high' | 'medium';
  studyStrategy: string;
  commonMistakes: string[];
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
  confidenceBoost: string;
}

export interface PriorityMatrix {
  critical: Array<{ chapter: string; subject: string; reason: string }>;
  high: Array<{ chapter: string; subject: string; reason: string }>;
  medium: Array<{ chapter: string; subject: string; reason: string }>;
}

export interface RepeaterSubjectImprovementPlan {
  overallAssessment: {
    strongestSubject: 'Mathematics' | 'Physics' | 'Chemistry';
    weakestSubject: 'Mathematics' | 'Physics' | 'Chemistry';
    balanced: boolean;
    overallStrategy: string;
  };
  subjectPlans: {
    mathematics: RepeaterSubjectPlan;
    physics: RepeaterSubjectPlan;
    chemistry: RepeaterSubjectPlan;
  };
  quickWins: QuickWin[];
  priorityMatrix: PriorityMatrix;
}

/**
 * Common repeater mistakes by subject
 */
const COMMON_MISTAKES: Record<'Mathematics' | 'Physics' | 'Chemistry', string[]> = {
  Mathematics: [
    'Calculation errors in long problems',
    'Not reading the question carefully (missing conditions)',
    'Skipping steps in solution (losing marks)',
    'Time management: Spending too much time on one problem',
    'Not practicing enough previous year questions',
    'Conceptual gaps in calculus and coordinate geometry'
  ],
  Physics: [
    'Sign errors in numerical problems',
    'Unit conversion mistakes',
    'Not drawing proper diagrams for mechanics problems',
    'Conceptual confusion in electromagnetism',
    'Not practicing enough numerical problems',
    'Time management: Physics problems take longer'
  ],
  Chemistry: [
    'Organic reaction mechanisms not clear',
    'Inorganic chemistry: Memorization without understanding',
    'Physical chemistry: Formula application errors',
    'Not practicing enough reaction-based questions',
    'Missing minor details in organic reactions',
    'Time management: Chemistry should be fastest'
  ]
};

/**
 * Generate subject plan
 */
function generateSubjectPlan(
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  currentScore: number,
  signals: JEERepeaterSignalBands,
  chapters: JEEChapterAnalysis[],
  psychology: RepeaterPsychologyProfile
): RepeaterSubjectPlan {
  // Filter chapters for this subject
  const subjectChapters = chapters.filter(c => c.subject === subject);
  
  // Calculate target score (improve by 20-30 points)
  const targetScore = Math.min(100, currentScore + (psychology.emotionalState.recoveryLevel === 'fragile' ? 20 : 30));
  
  // Identify improvement areas from chapters
  const improvementAreas: ImprovementArea[] = [];
  const topChapters = getTopPriorityJEERepeaterChapters(subjectChapters, 5);
  
  for (const chapter of topChapters) {
    if (chapter.currentReadiness < 70) {
      const area: ImprovementArea = {
        area: chapter.chapter,
        currentLevel: chapter.currentReadiness < 40 ? `Weak (${Math.round(chapter.currentReadiness)}%)` :
                     chapter.currentReadiness < 60 ? `Moderate (${Math.round(chapter.currentReadiness)}%)` :
                     `Fair (${Math.round(chapter.currentReadiness)}%)`,
        targetLevel: `Strong (${Math.min(100, Math.round(chapter.currentReadiness + chapter.improvementPotential * 0.7))}%)`,
        actionItems: generateActionItems(chapter, subject, psychology),
        timeRequired: chapter.timeRequired,
        expectedScoreImpact: Math.round((chapter.improvementPotential / 100) * chapter.jeeWeightage * 0.7),
        confidenceBuilding: generateConfidenceBuildingMessage(chapter, subject, psychology)
      };
      improvementAreas.push(area);
    }
  }
  
  // Determine priority
  let priority: 'critical' | 'high' | 'medium' = 'medium';
  if (currentScore < 40) {
    priority = 'critical';
  } else if (currentScore < 60) {
    priority = 'high';
  }
  
  // Study strategy
  let studyStrategy = '';
  if (subject === 'Mathematics') {
    studyStrategy = psychology.emotionalState.recoveryLevel === 'fragile'
      ? 'Start with basic concepts, build confidence through easy problems, gradually increase difficulty'
      : 'Focus on high-weightage chapters (Calculus, Coordinate Geometry), practice time-bound problems';
  } else if (subject === 'Physics') {
    studyStrategy = psychology.emotionalState.recoveryLevel === 'fragile'
      ? 'Build conceptual clarity first, then practice numericals. Start with mechanics (easier), then electromagnetism'
      : 'Balance conceptual understanding with numerical practice. Focus on problem-solving techniques';
  } else {
    studyStrategy = psychology.emotionalState.recoveryLevel === 'fragile'
      ? 'Systematic approach: Start with basic organic reactions, build mechanism understanding, then practice'
      : 'Focus on organic reactions (high weightage), quick revision of inorganic, practice physical chemistry problems';
  }
  
  // Improvement timeline
  const improvementTimeline = {
    week1_2: `Foundation: Review basic concepts, solve easy-medium problems (${improvementAreas.slice(0, 2).map(a => a.area).join(', ')})`,
    week3_4: `Building: Practice medium problems, identify weak areas (${improvementAreas.slice(2, 4).map(a => a.area).join(', ') || 'Continue foundation topics'})`,
    month2: `Strengthening: Focus on high-weightage chapters, practice time-bound problems`,
    month3: `Mastery: Advanced problems, previous year questions, mock test analysis`
  };
  
  return {
    currentScore: Math.round(currentScore),
    targetScore: Math.round(targetScore),
    improvementAreas: improvementAreas.slice(0, 6), // Top 6 areas
    priority,
    studyStrategy,
    commonMistakes: COMMON_MISTAKES[subject],
    improvementTimeline
  };
}

/**
 * Generate action items for a chapter
 */
function generateActionItems(
  chapter: JEEChapterAnalysis,
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  psychology: RepeaterPsychologyProfile
): string[] {
  const items: string[] = [];
  
  if (chapter.currentReadiness < 40) {
    items.push(`Start from basics: Review fundamental concepts of ${chapter.chapter}`);
    items.push(`Solve 20-30 easy problems to build confidence`);
    items.push(`Watch concept videos or refer to NCERT/standard textbook`);
  } else if (chapter.currentReadiness < 60) {
    items.push(`Strengthen concepts: Review ${chapter.chapter} with focus on weak areas`);
    items.push(`Solve 30-40 medium problems`);
    items.push(`Practice previous year JEE questions from this chapter`);
  } else {
    items.push(`Practice advanced problems from ${chapter.chapter}`);
    items.push(`Focus on speed and accuracy`);
    items.push(`Solve mixed problems (this chapter + others)`);
  }
  
  // Psychology-aware additions
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    items.push('Start with easier problems to build confidence');
    items.push('Celebrate small improvements');
  }
  
  if (psychology.psychologicalBarriers.perfectionism) {
    items.push('Accept that mistakes are part of learning');
    items.push('Focus on progress, not perfection');
  }
  
  return items;
}

/**
 * Generate confidence building message
 */
function generateConfidenceBuildingMessage(
  chapter: JEEChapterAnalysis,
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  psychology: RepeaterPsychologyProfile
): string {
  if (chapter.difficulty === 'easy' && chapter.currentReadiness < 60) {
    return `Improving ${chapter.chapter} is a quick win - it's relatively easy and will boost your confidence quickly.`;
  }
  
  if (chapter.jeeWeightage >= 5 && chapter.currentReadiness < 50) {
    return `Mastering ${chapter.chapter} will significantly improve your ${subject} score and overall rank. High impact, worth the effort.`;
  }
  
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    return `Focusing on ${chapter.chapter} will help you build confidence through systematic improvement.`;
  }
  
  return `Improving ${chapter.chapter} will strengthen your ${subject} foundation and improve your problem-solving ability.`;
}

/**
 * Identify quick wins
 */
function identifyQuickWins(
  chapters: JEEChapterAnalysis[],
  psychology: RepeaterPsychologyProfile
): QuickWin[] {
  // Quick wins: Easy difficulty, low current readiness, high improvement potential
  const quickWinChapters = chapters.filter(c => 
    c.difficulty === 'easy' && 
    c.currentReadiness < 60 && 
    c.improvementPotential > 60
  ).slice(0, 5);
  
  return quickWinChapters.map(chapter => {
    const targetScore = Math.min(100, chapter.currentReadiness + chapter.improvementPotential * 0.7);
    const scoreImprovement = targetScore - chapter.currentReadiness;
    
    // Estimate rank improvement (rough: 1 point improvement ≈ 1000 rank improvement for JEE Main)
    const rankImprovement = Math.round(scoreImprovement * 1000);
    const rankImprovementStr = rankImprovement < 1000 
      ? `${rankImprovement} ranks`
      : `${(rankImprovement / 1000).toFixed(1)}k ranks`;
    
    return {
      chapter: chapter.chapter,
      subject: chapter.subject,
      currentScore: Math.round(chapter.currentReadiness),
      targetScore: Math.round(targetScore),
      timeRequired: chapter.timeRequired,
      expectedRankImprovement: rankImprovementStr,
      confidenceBoost: `Quick improvement in ${chapter.chapter} will boost your confidence and momentum. Easy to achieve, high impact.`
    };
  });
}

/**
 * Build priority matrix
 */
function buildPriorityMatrix(chapters: JEEChapterAnalysis[]): PriorityMatrix {
  const critical: Array<{ chapter: string; subject: string; reason: string }> = [];
  const high: Array<{ chapter: string; subject: string; reason: string }> = [];
  const medium: Array<{ chapter: string; subject: string; reason: string }> = [];
  
  for (const chapter of chapters) {
    const item = {
      chapter: chapter.chapter,
      subject: chapter.subject,
      reason: chapter.priority === 'critical' 
        ? `High weightage (${chapter.jeeWeightage} marks) + Low readiness (${Math.round(chapter.currentReadiness)}%)`
        : chapter.priority === 'high'
        ? `Medium-high weightage (${chapter.jeeWeightage} marks) + Needs improvement`
        : `Standard priority`
    };
    
    if (chapter.priority === 'critical') {
      critical.push(item);
    } else if (chapter.priority === 'high') {
      high.push(item);
    } else {
      medium.push(item);
    }
  }
  
  return { critical, high, medium };
}

/**
 * Main function: Generate repeater subject improvement plan
 */
export function generateRepeaterSubjectImprovementPlan(
  finalSignals: FinalSignals,
  psychology: RepeaterPsychologyProfile
): RepeaterSubjectImprovementPlan {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  
  // Calculate subject scores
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
  const balanced = scores[0].score - scores[2].score < 20; // Less than 20 point difference
  
  // Analyze chapters
  const chapters = analyzeJEERepeaterChapters(finalSignals);
  
  // Generate subject plans
  const mathematicsPlan = generateSubjectPlan('Mathematics', mathScore, signals, chapters, psychology);
  const physicsPlan = generateSubjectPlan('Physics', physicsScore, signals, chapters, psychology);
  const chemistryPlan = generateSubjectPlan('Chemistry', chemistryScore, signals, chapters, psychology);
  
  // Identify quick wins
  const quickWins = identifyQuickWins(chapters, psychology);
  
  // Build priority matrix
  const priorityMatrix = buildPriorityMatrix(chapters);
  
  // Overall strategy
  let overallStrategy = '';
  if (balanced) {
    overallStrategy = 'Your subjects are relatively balanced. Focus on improving all three subjects simultaneously, with slightly more time on weaker areas.';
  } else {
    overallStrategy = `Your strongest subject is ${strongestSubject} and weakest is ${weakestSubject}. ` +
      `Focus on improving ${weakestSubject} significantly while maintaining ${strongestSubject}. ` +
      `This balanced approach will maximize your overall score improvement.`;
  }
  
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    overallStrategy += ' Start with quick wins to build confidence, then tackle challenging areas.';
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
    priorityMatrix
  };
}


