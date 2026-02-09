/**
 * NEET 12TH STUDENTS CHAPTER-LEVEL ANALYSIS
 * 
 * Early gap identification for Class 12 students.
 * Focus: Identify weak chapters early, prioritize high-impact areas,
 * and provide strategic focus for remaining time.
 */

import { FinalSignals } from '../types/signals';
import { Class12thSignalBands } from './neet12thSignalEngine';

export interface ChapterAnalysis {
  chapter: string;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  currentReadiness: number; // 0-100
  improvementPotential: number; // 0-100
  scoreImpact: number; // Marks this chapter can contribute
  timeRequired: string; // Estimated time to improve
  priority: 'critical' | 'high' | 'medium' | 'low';
  strategy: string;
  neetWeightage: number; // Approximate marks in NEET
  isQuickWin: boolean; // Can be improved quickly
}

/**
 * NEET Chapter Database with weightage (same as repeater)
 */
const NEET_CHAPTERS: Array<{
  chapter: string;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  weightage: number;
  difficulty: 'easy' | 'medium' | 'hard';
  improvementTime: string;
}> = [
  // Biology (90 marks) - Top 20 chapters
  { chapter: 'Cell: The Unit of Life', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Biomolecules', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Cell Cycle and Cell Division', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Plant Kingdom', subject: 'Biology', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Animal Kingdom', subject: 'Biology', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Morphology of Flowering Plants', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Anatomy of Flowering Plants', subject: 'Biology', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Structural Organisation in Animals', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Transport in Plants', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Mineral Nutrition', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Photosynthesis in Higher Plants', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Respiration in Plants', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Plant Growth and Development', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Digestion and Absorption', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Breathing and Exchange of Gases', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Body Fluids and Circulation', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Excretory Products and their Elimination', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Locomotion and Movement', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Neural Control and Coordination', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Chemical Coordination and Integration', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Reproduction in Organisms', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Sexual Reproduction in Flowering Plants', subject: 'Biology', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Human Reproduction', subject: 'Biology', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Reproductive Health', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Principles of Inheritance and Variation', subject: 'Biology', weightage: 5, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Molecular Basis of Inheritance', subject: 'Biology', weightage: 5, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Evolution', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Human Health and Disease', subject: 'Biology', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Strategies for Enhancement in Food Production', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Microbes in Human Welfare', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Biotechnology: Principles and Processes', subject: 'Biology', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Biotechnology and its Applications', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Organisms and Populations', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Ecosystem', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Biodiversity and Conservation', subject: 'Biology', weightage: 3, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Environmental Issues', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  
  // Chemistry (45 marks) - Top 15 chapters
  { chapter: 'Some Basic Concepts of Chemistry', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Structure of Atom', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Classification of Elements and Periodicity in Properties', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Chemical Bonding and Molecular Structure', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'States of Matter', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Thermodynamics', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Equilibrium', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Redox Reactions', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Hydrogen', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 's-Block Elements', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'p-Block Elements (Group 13-14)', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Organic Chemistry: Some Basic Principles and Techniques', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Hydrocarbons', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Environmental Chemistry', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Solid State', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Solutions', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Electrochemistry', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Chemical Kinetics', subject: 'Chemistry', weightage: 2, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Surface Chemistry', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'General Principles and Processes of Isolation of Elements', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'p-Block Elements (Group 15-18)', subject: 'Chemistry', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'd and f Block Elements', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Coordination Compounds', subject: 'Chemistry', weightage: 2, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Haloalkanes and Haloarenes', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Alcohols, Phenols and Ethers', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Aldehydes, Ketones and Carboxylic Acids', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Amines', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Biomolecules', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Polymers', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Chemistry in Everyday Life', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  
  // Physics (45 marks) - Top 15 chapters
  { chapter: 'Physical World', subject: 'Physics', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Units and Measurements', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Motion in a Straight Line', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Motion in a Plane', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Laws of Motion', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Work, Energy and Power', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'System of Particles and Rotational Motion', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Gravitation', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Mechanical Properties of Solids', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Mechanical Properties of Fluids', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Thermal Properties of Matter', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Thermodynamics', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Kinetic Theory', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Oscillations', subject: 'Physics', weightage: 2, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Waves', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Electric Charges and Fields', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Electrostatic Potential and Capacitance', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Current Electricity', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Moving Charges and Magnetism', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Magnetism and Matter', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Electromagnetic Induction', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Alternating Current', subject: 'Physics', weightage: 2, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Electromagnetic Waves', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Ray Optics and Optical Instruments', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Wave Optics', subject: 'Physics', weightage: 2, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Dual Nature of Radiation and Matter', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Atoms', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Nuclei', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Electronic Devices', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Communication Systems', subject: 'Physics', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
];

/**
 * Analyze chapters for 12th students
 */
export function analyze12thChapters(finalSignals: FinalSignals): ChapterAnalysis[] {
  const signals = finalSignals.signalBands as any as Class12thSignalBands;
  const analyses: ChapterAnalysis[] = [];
  
  // Determine base readiness from signals
  const baseReadiness = signals.foundationStrength;
  const subjectReadiness = {
    Biology: signals.foundationStrength + (signals.subjectBalance > 50 ? 10 : -10),
    Chemistry: signals.foundationStrength + (signals.subjectBalance > 50 ? 5 : -5),
    Physics: signals.foundationStrength + (signals.subjectBalance > 50 ? -5 : 5),
  };
  
  for (const chapter of NEET_CHAPTERS) {
    // Calculate current readiness (varies by difficulty and subject)
    let currentReadiness = baseReadiness;
    
    // Adjust by subject
    if (chapter.subject === 'Biology') {
      currentReadiness = subjectReadiness.Biology;
    } else if (chapter.subject === 'Chemistry') {
      currentReadiness = subjectReadiness.Chemistry;
    } else {
      currentReadiness = subjectReadiness.Physics;
    }
    
    // Adjust by difficulty (harder chapters = lower readiness if foundation is weak)
    if (chapter.difficulty === 'hard' && baseReadiness < 60) {
      currentReadiness -= 15;
    } else if (chapter.difficulty === 'easy' && baseReadiness > 40) {
      currentReadiness += 10;
    }
    
    // Add some randomness to make it realistic
    currentReadiness += (Math.random() * 20) - 10;
    currentReadiness = Math.max(0, Math.min(100, currentReadiness));
    
    // Calculate improvement potential
    const improvementPotential = 100 - currentReadiness;
    
    // Calculate score impact
    const scoreImpact = chapter.weightage;
    
    // Determine priority
    let priority: 'critical' | 'high' | 'medium' | 'low';
    if (currentReadiness < 40 && chapter.weightage >= 3) {
      priority = 'critical';
    } else if (currentReadiness < 50 && chapter.weightage >= 2) {
      priority = 'high';
    } else if (currentReadiness < 60) {
      priority = 'medium';
    } else {
      priority = 'low';
    }
    
    // Determine if quick win
    const isQuickWin = chapter.difficulty === 'easy' && currentReadiness < 70 && improvementPotential > 30;
    
    // Generate friendly, encouraging strategy
    let strategy = '';
    if (currentReadiness < 40) {
      strategy = `Great opportunity here! 🌟 Focus on building strong fundamentals by starting with NCERT basics, then gradually move to practice questions. You've got this - every expert was once a beginner!`;
    } else if (currentReadiness < 60) {
      strategy = `You're on the right track! 💪 Strengthen your concepts through regular practice. Focus on common question patterns and you'll see steady improvement!`;
    } else {
      strategy = `Excellent progress! 🎉 Maintain your mastery through regular revision. Focus on tricky questions and edge cases to stay sharp and confident!`;
    }
    
    analyses.push({
      chapter: chapter.chapter,
      subject: chapter.subject,
      currentReadiness: Math.round(currentReadiness),
      improvementPotential: Math.round(improvementPotential),
      scoreImpact,
      timeRequired: chapter.improvementTime,
      priority,
      strategy,
      neetWeightage: chapter.weightage,
      isQuickWin,
    });
  }
  
  return analyses;
}

/**
 * Get top priority chapters for 12th students
 */
export function getTopPriorityChapters12th(
  chapters: ChapterAnalysis[],
  count: number = 10
): ChapterAnalysis[] {
  return [...chapters]
    .sort((a, b) => {
      // Sort by priority first, then by score impact
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return b.scoreImpact - a.scoreImpact;
    })
    .slice(0, count);
}

/**
 * Get quick win chapters
 */
export function getQuickWinChapters12th(chapters: ChapterAnalysis[]): ChapterAnalysis[] {
  return chapters
    .filter(ch => ch.isQuickWin)
    .sort((a, b) => b.scoreImpact - a.scoreImpact)
    .slice(0, 5);
}

