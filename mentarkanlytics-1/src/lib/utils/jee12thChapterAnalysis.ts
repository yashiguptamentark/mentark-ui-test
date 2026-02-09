/**
 * JEE 12TH CHAPTER-LEVEL ANALYSIS
 * 
 * Identifies weak chapters, improvement potential, and strategic focus areas for JEE Main
 * Focus: High-weightage chapters, quick wins, board-JEE overlap
 */

import { FinalSignals } from '../types/signals';
import { JEE12thSignalBands } from './jee12thSignalEngine';

export interface JEE12thChapterAnalysis {
  chapter: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  currentReadiness: number; // 0-100
  improvementPotential: number; // 0-100
  scoreImpact: number; // Marks this chapter can contribute (JEE Main: 1-6 marks)
  timeRequired: string; // Estimated time to improve
  priority: 'critical' | 'high' | 'medium' | 'low';
  strategy: string;
  jeeWeightage: number; // Approximate marks in JEE Main
  boardOverlap: 'high' | 'medium' | 'low'; // Overlap with board syllabus
}

/**
 * JEE Chapter Database with weightage (JEE Main: 90 questions, 300 marks)
 * Focus on 12th syllabus chapters
 */
const JEE_12TH_CHAPTERS: Array<{
  chapter: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  weightage: number; // Approximate marks in JEE Main
  difficulty: 'easy' | 'medium' | 'hard';
  improvementTime: string;
  boardOverlap: 'high' | 'medium' | 'low';
}> = [
  // Mathematics 12th (High weightage chapters)
  { chapter: 'Relations and Functions', subject: 'Mathematics', weightage: 3, difficulty: 'easy', improvementTime: '1 week', boardOverlap: 'high' },
  { chapter: 'Inverse Trigonometric Functions', subject: 'Mathematics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Matrices', subject: 'Mathematics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Determinants', subject: 'Mathematics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Continuity and Differentiability', subject: 'Mathematics', weightage: 5, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Applications of Derivatives', subject: 'Mathematics', weightage: 5, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Integrals', subject: 'Mathematics', weightage: 6, difficulty: 'hard', improvementTime: '4 weeks', boardOverlap: 'high' },
  { chapter: 'Applications of Integrals', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Differential Equations', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Vector Algebra', subject: 'Mathematics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'medium' },
  { chapter: 'Three Dimensional Geometry', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Linear Programming', subject: 'Mathematics', weightage: 2, difficulty: 'easy', improvementTime: '1 week', boardOverlap: 'high' },
  { chapter: 'Probability', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  
  // Physics 12th
  { chapter: 'Electric Charges and Fields', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Electrostatic Potential and Capacitance', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Current Electricity', subject: 'Physics', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks', boardOverlap: 'high' },
  { chapter: 'Moving Charges and Magnetism', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Magnetism and Matter', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Electromagnetic Induction', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Alternating Current', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Electromagnetic Waves', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week', boardOverlap: 'high' },
  { chapter: 'Ray Optics and Optical Instruments', subject: 'Physics', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks', boardOverlap: 'high' },
  { chapter: 'Wave Optics', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Dual Nature of Radiation and Matter', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Atoms', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Nuclei', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Semiconductor Electronics', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  
  // Chemistry 12th
  { chapter: 'The Solid State', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Solutions', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Electrochemistry', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Chemical Kinetics', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Surface Chemistry', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'General Principles and Processes of Isolation of Elements', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week', boardOverlap: 'medium' },
  { chapter: 'p-Block Elements (Group 15-18)', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'd and f Block Elements', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Coordination Compounds', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Haloalkanes and Haloarenes', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Alcohols, Phenols and Ethers', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Aldehydes, Ketones and Carboxylic Acids', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', boardOverlap: 'high' },
  { chapter: 'Amines', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Biomolecules', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', boardOverlap: 'high' },
  { chapter: 'Polymers', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week', boardOverlap: 'high' },
  { chapter: 'Chemistry in Everyday Life', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week', boardOverlap: 'high' },
];

/**
 * Analyze chapters for JEE 12th students
 */
export function analyzeJEE12thChapters(finalSignals: FinalSignals): JEE12thChapterAnalysis[] {
  const signals = finalSignals.signalBands as any as JEE12thSignalBands;
  const analyses: JEE12thChapterAnalysis[] = [];
  
  // Determine base readiness from signals
  const baseReadiness = signals.eleventhFoundationStrength || 50;
  const improvementPotential = signals.studyEfficiency || 50;
  
  // Subject-specific readiness
  const subjectReadiness = {
    Mathematics: signals.subjectStability?.mathematics || baseReadiness,
    Physics: signals.subjectStability?.physics || baseReadiness,
    Chemistry: signals.subjectStability?.chemistry || baseReadiness,
  };
  
  // Analyze each chapter
  for (const chapterData of JEE_12TH_CHAPTERS) {
    const subjectReadinessScore = subjectReadiness[chapterData.subject];
    
    // Calculate current readiness (lower for harder chapters if base is low)
    let currentReadiness = subjectReadinessScore;
    if (chapterData.difficulty === 'hard' && subjectReadinessScore < 60) {
      currentReadiness = Math.max(0, subjectReadinessScore - 15);
    } else if (chapterData.difficulty === 'medium' && subjectReadinessScore < 50) {
      currentReadiness = Math.max(0, subjectReadinessScore - 10);
    }
    
    // Calculate improvement potential
    let improvementPotentialScore = improvementPotential;
    if (chapterData.difficulty === 'easy') {
      improvementPotentialScore = Math.min(100, improvementPotential + 20);
    } else if (chapterData.difficulty === 'hard') {
      improvementPotentialScore = Math.max(0, improvementPotential - 10);
    }
    
    // Calculate priority
    let priority: 'critical' | 'high' | 'medium' | 'low' = 'medium';
    const scoreImpact = chapterData.weightage;
    const hasBoardOverlap = chapterData.boardOverlap === 'high';
    
    // Priority logic: High weightage + low readiness + board overlap = critical
    if (scoreImpact >= 5 && currentReadiness < 50 && hasBoardOverlap) {
      priority = 'critical';
    } else if (scoreImpact >= 4 && currentReadiness < 60) {
      priority = 'high';
    } else if (scoreImpact >= 3 && currentReadiness < 70) {
      priority = 'high';
    } else if (currentReadiness < 40) {
      priority = 'high';
    } else if (currentReadiness < 60) {
      priority = 'medium';
    } else {
      priority = 'low';
    }
    
    // Generate friendly, encouraging strategy
    let strategy = '';
    if (currentReadiness < 40) {
      strategy = `Great opportunity here! 🌟 Start from basics to build strong fundamentals, then gradually move to JEE-level problems. ${hasBoardOverlap ? 'Bonus: This chapter overlaps with boards - study once, score in both! 🎓' : 'You\'ve got this - every expert was once a beginner!'}`;
    } else if (currentReadiness < 60) {
      strategy = `You're on the right track! 💪 Strengthen your concepts through regular practice. Solve previous year JEE questions and focus on problem-solving speed. ${hasBoardOverlap ? 'Use board prep to reinforce JEE concepts - double the benefit! 🎯' : 'Keep going - steady progress leads to success!'}`;
    } else if (currentReadiness < 80) {
      strategy = `Practice advanced problems. Focus on JEE Advanced level questions and time management.`;
    } else {
      strategy = `Maintain mastery. Regular revision and solving challenging problems to stay sharp.`;
    }
    
    analyses.push({
      chapter: chapterData.chapter,
      subject: chapterData.subject,
      currentReadiness: Math.round(currentReadiness),
      improvementPotential: Math.round(improvementPotentialScore),
      scoreImpact: scoreImpact,
      timeRequired: chapterData.improvementTime,
      priority,
      strategy,
      jeeWeightage: chapterData.weightage,
      boardOverlap: chapterData.boardOverlap,
    });
  }
  
  // Sort by priority and score impact
  analyses.sort((a, b) => {
    const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    // If same priority, prefer high board overlap
    if (a.boardOverlap === 'high' && b.boardOverlap !== 'high') return -1;
    if (b.boardOverlap === 'high' && a.boardOverlap !== 'high') return 1;
    return b.scoreImpact - a.scoreImpact;
  });
  
  return analyses;
}

/**
 * Get top priority chapters
 */
export function getTopPriorityJEE12thChapters(analyses: JEE12thChapterAnalysis[], limit: number = 10): JEE12thChapterAnalysis[] {
  return analyses
    .filter(a => a.priority === 'critical' || a.priority === 'high')
    .slice(0, limit);
}

/**
 * Get quick win chapters (easy to improve, good score impact, board overlap)
 */
export function getQuickWinJEE12thChapters(analyses: JEE12thChapterAnalysis[]): JEE12thChapterAnalysis[] {
  return analyses
    .filter(a => a.improvementPotential >= 70 && a.currentReadiness < 60 && a.scoreImpact >= 2 && a.boardOverlap === 'high')
    .slice(0, 5);
}

