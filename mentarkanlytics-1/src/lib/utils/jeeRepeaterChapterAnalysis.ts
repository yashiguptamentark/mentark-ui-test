/**
 * JEE REPEATER CHAPTER-LEVEL ANALYSIS
 * 
 * Identifies weak chapters, improvement potential, and strategic focus areas for JEE Main and Advanced
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';

export interface JEEChapterAnalysis {
  chapter: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  currentReadiness: number; // 0-100
  improvementPotential: number; // 0-100
  scoreImpact: number; // Marks this chapter can contribute (JEE Main: 1-4 marks per chapter)
  timeRequired: string; // Estimated time to improve
  priority: 'critical' | 'high' | 'medium' | 'low';
  strategy: string;
  jeeWeightage: number; // Approximate marks in JEE Main
  difficulty: 'easy' | 'medium' | 'hard';
}

/**
 * JEE Chapter Database with weightage (JEE Main: 90 questions, 300 marks)
 */
const JEE_CHAPTERS: Array<{
  chapter: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  weightage: number; // Approximate marks in JEE Main
  difficulty: 'easy' | 'medium' | 'hard';
  improvementTime: string;
}> = [
  // Mathematics (30 questions, 100 marks)
  { chapter: 'Sets, Relations and Functions', subject: 'Mathematics', weightage: 3, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Complex Numbers and Quadratic Equations', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Matrices and Determinants', subject: 'Mathematics', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Permutations and Combinations', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Mathematical Induction', subject: 'Mathematics', weightage: 1, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Binomial Theorem', subject: 'Mathematics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Sequences and Series', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Limits, Continuity and Differentiability', subject: 'Mathematics', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks' },
  { chapter: 'Integral Calculus', subject: 'Mathematics', weightage: 6, difficulty: 'hard', improvementTime: '4 weeks' },
  { chapter: 'Differential Equations', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Coordinate Geometry', subject: 'Mathematics', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks' },
  { chapter: '3D Geometry', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Vector Algebra', subject: 'Mathematics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Statistics and Probability', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Trigonometry', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  
  // Physics (30 questions, 100 marks)
  { chapter: 'Physics and Measurement', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Kinematics', subject: 'Physics', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Laws of Motion', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Work, Energy and Power', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Rotational Motion', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Gravitation', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Properties of Solids and Liquids', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Thermodynamics', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Kinetic Theory of Gases', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Oscillations and Waves', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Electrostatics', subject: 'Physics', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks' },
  { chapter: 'Current Electricity', subject: 'Physics', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks' },
  { chapter: 'Magnetic Effects of Current and Magnetism', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Electromagnetic Induction and AC', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Electromagnetic Waves', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Optics', subject: 'Physics', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks' },
  { chapter: 'Dual Nature of Matter and Radiation', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Atoms and Nuclei', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Electronic Devices', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Communication Systems', subject: 'Physics', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  
  // Chemistry (30 questions, 100 marks)
  { chapter: 'Some Basic Concepts in Chemistry', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'States of Matter', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Atomic Structure', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Chemical Bonding and Molecular Structure', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Thermodynamics', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Chemical Equilibrium', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Ionic Equilibrium', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Redox Reactions and Electrochemistry', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Chemical Kinetics', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Surface Chemistry', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Classification of Elements and Periodicity', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Hydrogen', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 's-Block Elements', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'p-Block Elements (Group 13-14)', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'p-Block Elements (Group 15-18)', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'd and f Block Elements', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Coordination Compounds', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Environmental Chemistry', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Purification and Characterisation of Organic Compounds', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Some Basic Principles of Organic Chemistry', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Hydrocarbons', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Organic Compounds Containing Halogens', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Organic Compounds Containing Oxygen', subject: 'Chemistry', weightage: 5, difficulty: 'hard', improvementTime: '4 weeks' },
  { chapter: 'Organic Compounds Containing Nitrogen', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Biomolecules', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Polymers', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Chemistry in Everyday Life', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
];

/**
 * Analyze chapters for JEE repeaters
 */
export function analyzeJEERepeaterChapters(finalSignals: FinalSignals): JEEChapterAnalysis[] {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  const analyses: JEEChapterAnalysis[] = [];
  
  // Determine base readiness from signals
  const baseReadiness = signals.academic || 50;
  const improvementPotential = signals.chapterMasteryImprovement || 50;
  
  // Subject-specific readiness (infer from signals)
  const subjectReadiness = {
    Mathematics: baseReadiness,
    Physics: baseReadiness,
    Chemistry: baseReadiness,
  };
  
  // Analyze each chapter
  for (const chapterData of JEE_CHAPTERS) {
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
    if (scoreImpact >= 5 && currentReadiness < 50) {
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
    
    // Generate friendly, encouraging strategy for repeaters
    let strategy = '';
    if (currentReadiness < 40) {
      strategy = `This is your comeback chapter! 🌟 Start from basics to rebuild strong fundamentals, then gradually move to JEE-level problems. You've got experience now - use it to your advantage!`;
    } else if (currentReadiness < 60) {
      strategy = `You're making great progress! 💪 Strengthen your concepts through regular practice. Solve previous year JEE questions and focus on problem-solving speed. This time, you know what to expect!`;
    } else if (currentReadiness < 80) {
      strategy = `Excellent work! 🎉 Practice advanced problems to push yourself further. Focus on JEE Advanced level questions and time management. You're building on your previous experience!`;
    } else {
      strategy = `Outstanding! 🌟 Maintain your mastery through regular revision and solving challenging problems to stay sharp. You're in a great position - keep this momentum going!`;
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
      difficulty: chapterData.difficulty,
    });
  }
  
  // Sort by priority and score impact
  analyses.sort((a, b) => {
    const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    return b.scoreImpact - a.scoreImpact;
  });
  
  return analyses;
}

/**
 * Get top priority chapters
 */
export function getTopPriorityJEERepeaterChapters(analyses: JEEChapterAnalysis[], limit: number = 10): JEEChapterAnalysis[] {
  return analyses
    .filter(a => a.priority === 'critical' || a.priority === 'high')
    .slice(0, limit);
}

/**
 * Get quick win chapters (easy to improve, good score impact)
 */
export function getQuickWinJEERepeaterChapters(analyses: JEEChapterAnalysis[]): JEEChapterAnalysis[] {
  return analyses
    .filter(a => a.improvementPotential >= 70 && a.currentReadiness < 60 && a.scoreImpact >= 2)
    .slice(0, 5);
}

