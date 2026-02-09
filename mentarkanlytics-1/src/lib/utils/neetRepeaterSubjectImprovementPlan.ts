/**
 * NEET REPEATER SUBJECT IMPROVEMENT PLAN
 * 
 * Generates detailed subject-wise improvement plans for NEET repeaters with:
 * - Psychology-aware messaging (confidence building)
 * - Chapter-level action items
 * - Common repeater mistakes
 * - Improvement timelines
 * - Quick wins identification
 */

import { FinalSignals } from '../types/signals';
import { RepeaterSignalBands } from './neetRepeaterSignalEngine';
import { NEETRepeaterPsychologyProfile } from './neetRepeaterPsychologyAnalyzer';
import { ChapterAnalysis, analyzeRepeaterChapters, getTopPriorityChapters } from './neetRepeaterChapterAnalysis';
import { calculateNEETSubjectScores } from './subjectScoreCalculator';

export interface NEETImprovementArea {
  area: string; // "Cell Biology", "Organic Chemistry", "Mechanics"
  currentLevel: string; // "Weak (40%)", "Moderate (60%)"
  targetLevel: string; // "Strong (80%)"
  actionItems: string[];
  timeRequired: string;
  expectedScoreImpact: number; // Marks improvement
  confidenceBuilding: string; // How this improvement builds confidence
}

export interface NEETRepeaterSubjectPlan {
  currentScore: number; // 0-100
  targetScore: number;
  improvementAreas: NEETImprovementArea[];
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

export interface NEETQuickWin {
  chapter: string;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  currentScore: number;
  targetScore: number;
  timeRequired: string;
  expectedRankImprovement: string;
  confidenceBoost: string;
}

export interface NEETPriorityMatrix {
  critical: Array<{ chapter: string; subject: string; reason: string }>;
  high: Array<{ chapter: string; subject: string; reason: string }>;
  medium: Array<{ chapter: string; subject: string; reason: string }>;
}

export interface NEETRepeaterSubjectImprovementPlan {
  overallAssessment: {
    strongestSubject: 'Biology' | 'Chemistry' | 'Physics';
    weakestSubject: 'Biology' | 'Chemistry' | 'Physics';
    balanced: boolean;
    overallStrategy: string;
  };
  subjectPlans: {
    biology: NEETRepeaterSubjectPlan;
    chemistry: NEETRepeaterSubjectPlan;
    physics: NEETRepeaterSubjectPlan;
  };
  quickWins: NEETQuickWin[];
  priorityMatrix: NEETPriorityMatrix;
}

/**
 * Common repeater mistakes by subject (NEET-specific)
 */
const COMMON_MISTAKES: Record<'Biology' | 'Chemistry' | 'Physics', string[]> = {
  Biology: [
    'Not reading NCERT carefully (missing details)',
    'Confusing similar concepts (plant vs animal, etc.)',
    'Not practicing diagram-based questions',
    'Memorizing without understanding concepts',
    'Not revising regularly (Biology needs frequent revision)',
    'Time management: Biology should be fastest (easy marks)'
  ],
  Chemistry: [
    'Organic reaction mechanisms not clear',
    'Inorganic chemistry: Memorization without understanding patterns',
    'Physical chemistry: Formula application errors',
    'Not practicing enough reaction-based questions',
    'Missing minor details in organic reactions',
    'Time management: Chemistry should be fast (quick recall)'
  ],
  Physics: [
    'Conceptual gaps in mechanics and electromagnetism',
    'Not drawing proper diagrams for problems',
    'Unit conversion mistakes',
    'Not practicing enough numerical problems',
    'Formula application without understanding concepts',
    'Time management: Physics takes longer (needs more time)'
  ]
};

/**
 * Generate subject plan
 */
function generateSubjectPlan(
  subject: 'Biology' | 'Chemistry' | 'Physics',
  currentScore: number,
  signals: RepeaterSignalBands,
  chapters: ChapterAnalysis[],
  psychology: NEETRepeaterPsychologyProfile
): NEETRepeaterSubjectPlan {
  // Filter chapters for this subject
  const subjectChapters = chapters.filter(c => c.subject === subject);
  
  // Calculate target score (improve by 20-30 points)
  const targetScore = Math.min(100, currentScore + (psychology.emotionalState.recoveryLevel === 'fragile' ? 20 : 30));
  
  // Identify improvement areas from chapters
  const improvementAreas: NEETImprovementArea[] = [];
  const topChapters = getTopPriorityChapters(subjectChapters, 5);
  
  for (const chapter of topChapters) {
    if (chapter.currentReadiness < 70) {
      const area: NEETImprovementArea = {
        area: chapter.chapter,
        currentLevel: chapter.currentReadiness < 40 ? `Weak (${Math.round(chapter.currentReadiness)}%)` :
                     chapter.currentReadiness < 60 ? `Moderate (${Math.round(chapter.currentReadiness)}%)` :
                     `Fair (${Math.round(chapter.currentReadiness)}%)`,
        targetLevel: `Strong (${Math.min(100, Math.round(chapter.currentReadiness + chapter.improvementPotential * 0.7))}%)`,
        actionItems: generateActionItems(chapter, subject, psychology),
        timeRequired: chapter.timeRequired,
        expectedScoreImpact: Math.round((chapter.improvementPotential / 100) * chapter.neetWeightage * 0.7),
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
  
  // Study strategy (NEET-specific)
  let studyStrategy = '';
  if (subject === 'Biology') {
    studyStrategy = psychology.emotionalState.recoveryLevel === 'fragile'
      ? 'Start with NCERT basics, build confidence through easy questions, gradually increase difficulty'
      : 'Focus on NCERT thoroughly (90 marks), practice diagram-based questions, regular revision';
  } else if (subject === 'Chemistry') {
    studyStrategy = psychology.emotionalState.recoveryLevel === 'fragile'
      ? 'Systematic approach: Start with basic organic reactions, build mechanism understanding, then practice'
      : 'Focus on organic reactions (high weightage), quick revision of inorganic, practice physical chemistry problems';
  } else {
    studyStrategy = psychology.emotionalState.recoveryLevel === 'fragile'
      ? 'Build conceptual clarity first, then practice numericals. Start with mechanics (easier), then electromagnetism'
      : 'Balance conceptual understanding with numerical practice. Focus on problem-solving techniques';
  }
  
  // Improvement timeline
  const improvementTimeline = {
    week1_2: `Foundation: Review basic concepts, solve easy-medium questions (${improvementAreas.slice(0, 2).map(a => a.area).join(', ')})`,
    week3_4: `Building: Practice medium questions, identify weak areas (${improvementAreas.slice(2, 4).map(a => a.area).join(', ') || 'Continue foundation topics'})`,
    month2: `Strengthening: Focus on high-weightage chapters, practice time-bound questions`,
    month3: `Mastery: Advanced questions, previous year NEET questions, mock test analysis`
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
  chapter: ChapterAnalysis,
  subject: 'Biology' | 'Chemistry' | 'Physics',
  psychology: NEETRepeaterPsychologyProfile
): string[] {
  const items: string[] = [];
  
  if (chapter.currentReadiness < 40) {
    items.push(`Start from basics: Review fundamental concepts of ${chapter.chapter}`);
    items.push(`Solve 20-30 easy questions to build confidence`);
    items.push(subject === 'Biology' ? 'Read NCERT thoroughly for this chapter' :
               subject === 'Chemistry' ? 'Watch concept videos or refer to NCERT/standard textbook' :
               'Watch concept videos or refer to NCERT/standard textbook');
  } else if (chapter.currentReadiness < 60) {
    items.push(`Strengthen concepts: Review ${chapter.chapter} with focus on weak areas`);
    items.push(`Solve 30-40 medium questions`);
    items.push(`Practice previous year NEET questions from this chapter`);
  } else {
    items.push(`Practice advanced questions from ${chapter.chapter}`);
    items.push(`Focus on speed and accuracy`);
    items.push(`Solve mixed questions (this chapter + others)`);
  }
  
  // Psychology-aware additions
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    items.push('Start with easier questions to build confidence');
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
  chapter: ChapterAnalysis,
  subject: 'Biology' | 'Chemistry' | 'Physics',
  psychology: NEETRepeaterPsychologyProfile
): string {
  if (chapter.priority === 'critical' && chapter.currentReadiness < 50) {
    return `Mastering ${chapter.chapter} will significantly improve your ${subject} score and overall rank. High impact, worth the effort.`;
  }
  
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    return `Focusing on ${chapter.chapter} will help you build confidence through systematic improvement.`;
  }
  
  return `Improving ${chapter.chapter} will strengthen your ${subject} foundation and improve your question-solving ability.`;
}

/**
 * Identify quick wins
 */
function identifyQuickWins(
  chapters: ChapterAnalysis[],
  psychology: NEETRepeaterPsychologyProfile
): NEETQuickWin[] {
  // Quick wins: Easy difficulty, low current readiness, high improvement potential
  const quickWinChapters = chapters.filter(c => 
    c.priority !== 'low' &&
    c.currentReadiness < 60 && 
    c.improvementPotential > 60
  ).slice(0, 6); // Top 6 quick wins
  
  return quickWinChapters.map(chapter => {
    const targetScore = Math.min(100, chapter.currentReadiness + chapter.improvementPotential * 0.7);
    const scoreImprovement = targetScore - chapter.currentReadiness;
    
    // Estimate rank improvement (rough: 1 mark improvement ≈ 500 rank improvement for NEET)
    const rankImprovement = Math.round(scoreImprovement * chapter.neetWeightage * 500);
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
function buildPriorityMatrix(chapters: ChapterAnalysis[]): NEETPriorityMatrix {
  const critical: Array<{ chapter: string; subject: string; reason: string }> = [];
  const high: Array<{ chapter: string; subject: string; reason: string }> = [];
  const medium: Array<{ chapter: string; subject: string; reason: string }> = [];
  
  for (const chapter of chapters) {
    const item = {
      chapter: chapter.chapter,
      subject: chapter.subject,
      reason: chapter.priority === 'critical' 
        ? `High weightage (${chapter.neetWeightage} marks) + Low readiness (${Math.round(chapter.currentReadiness)}%)`
        : chapter.priority === 'high'
        ? `Medium-high weightage (${chapter.neetWeightage} marks) + Needs improvement`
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
 * Main function: Generate NEET repeater subject improvement plan
 */
export function generateNEETRepeaterSubjectImprovementPlan(
  finalSignals: FinalSignals,
  chapters: ChapterAnalysis[],
  psychology: NEETRepeaterPsychologyProfile
): NEETRepeaterSubjectImprovementPlan {
  const signals = finalSignals.signalBands as any as RepeaterSignalBands;
  
  // Calculate subject scores
  const subjectScores = calculateNEETSubjectScores(finalSignals);
  const biologyScore = subjectScores.Biology || 50;
  const chemistryScore = subjectScores.Chemistry || 50;
  const physicsScore = subjectScores.Physics || 50;
  
  // Identify strongest and weakest
  const scores = [
    { subject: 'Biology' as const, score: biologyScore },
    { subject: 'Chemistry' as const, score: chemistryScore },
    { subject: 'Physics' as const, score: physicsScore }
  ];
  scores.sort((a, b) => b.score - a.score);
  const strongestSubject = scores[0].subject;
  const weakestSubject = scores[2].subject;
  const balanced = scores[0].score - scores[2].score < 20; // Less than 20 point difference
  
  // Generate subject plans
  const biologyPlan = generateSubjectPlan('Biology', biologyScore, signals, chapters, psychology);
  const chemistryPlan = generateSubjectPlan('Chemistry', chemistryScore, signals, chapters, psychology);
  const physicsPlan = generateSubjectPlan('Physics', physicsScore, signals, chapters, psychology);
  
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
      biology: biologyPlan,
      chemistry: chemistryPlan,
      physics: physicsPlan
    },
    quickWins,
    priorityMatrix
  };
}


