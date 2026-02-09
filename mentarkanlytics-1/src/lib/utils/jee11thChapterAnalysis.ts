/**
 * JEE 11TH STUDENTS CHAPTER-LEVEL ANALYSIS
 * 
 * Early prioritization and smart focus for Class 11 JEE students.
 * Focus: Identify which chapters to focus on early, simplification strategies,
 * and building foundation smartly for JEE Main and Advanced.
 */

import { FinalSignals } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';

export interface ChapterAnalysisJEE11th {
  chapter: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  currentReadiness: number; // 0-100
  improvementPotential: number; // 0-100
  scoreImpact: number; // Marks this chapter can contribute
  timeRequired: string; // Estimated time to master
  priority: 'critical' | 'high' | 'medium' | 'low';
  strategy: string;
  simplificationTip: string; // How to simplify this chapter
  jeeWeightage: number; // Approximate marks in JEE Main
  isFoundationChapter: boolean; // Important for building base
  isQuickWin: boolean; // Can be mastered quickly
}

/**
 * JEE 11th Chapter Database (focus on 11th syllabus)
 * JEE Main: 90 questions (30 Math, 30 Physics, 30 Chemistry)
 */
const JEE_11TH_CHAPTERS: Array<{
  chapter: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  weightage: number;
  difficulty: 'easy' | 'medium' | 'hard';
  improvementTime: string;
  isFoundation: boolean;
  simplificationTip: string;
}> = [
  // Mathematics 11th (Foundation chapters)
  { chapter: 'Sets', subject: 'Mathematics', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Focus on set operations and Venn diagrams' },
  { chapter: 'Relations and Functions', subject: 'Mathematics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Master function types and their properties' },
  { chapter: 'Trigonometric Functions', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Memorize identities and practice angle transformations' },
  { chapter: 'Principle of Mathematical Induction', subject: 'Mathematics', weightage: 1, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Understand the three-step process' },
  { chapter: 'Complex Numbers and Quadratic Equations', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Master operations and geometric representation' },
  { chapter: 'Linear Inequalities', subject: 'Mathematics', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Focus on graphical method' },
  { chapter: 'Permutations and Combinations', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Distinguish between P and C clearly' },
  { chapter: 'Binomial Theorem', subject: 'Mathematics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master general term and applications' },
  { chapter: 'Sequences and Series', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on AP, GP, and special series' },
  { chapter: 'Straight Lines', subject: 'Mathematics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Master different forms of line equations' },
  { chapter: 'Conic Sections', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Understand geometric properties of conics' },
  { chapter: 'Introduction to Three Dimensional Geometry', subject: 'Mathematics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Visualize 3D space and coordinates' },
  { chapter: 'Limits and Derivatives', subject: 'Mathematics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Master limit evaluation techniques and derivative rules' },
  { chapter: 'Mathematical Reasoning', subject: 'Mathematics', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Focus on logical connectives' },
  { chapter: 'Statistics', subject: 'Mathematics', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Master mean, median, mode formulas' },
  { chapter: 'Probability', subject: 'Mathematics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Understand conditional probability and Bayes theorem' },
  
  // Physics 11th
  { chapter: 'Physical World', subject: 'Physics', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Understand scope and excitement of physics' },
  { chapter: 'Units and Measurements', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Master significant figures and errors' },
  { chapter: 'Motion in a Straight Line', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Focus on equations of motion' },
  { chapter: 'Motion in a Plane', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Break down into components' },
  { chapter: 'Laws of Motion', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Master free body diagrams' },
  { chapter: 'Work, Energy and Power', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Understand work-energy theorem' },
  { chapter: 'System of Particles and Rotational Motion', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on center of mass and moment of inertia' },
  { chapter: 'Gravitation', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master universal law and orbital motion' },
  { chapter: 'Mechanical Properties of Solids', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Understand stress, strain, and moduli' },
  { chapter: 'Mechanical Properties of Fluids', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master Pascal law and Bernoulli principle' },
  { chapter: 'Thermal Properties of Matter', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Focus on heat transfer mechanisms' },
  { chapter: 'Thermodynamics', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Understand laws of thermodynamics' },
  { chapter: 'Kinetic Theory', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master kinetic theory assumptions' },
  { chapter: 'Oscillations', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on SHM equations and energy' },
  { chapter: 'Waves', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Understand wave equation and superposition' },
  
  // Chemistry 11th
  { chapter: 'Some Basic Concepts of Chemistry', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Master mole concept and stoichiometry' },
  { chapter: 'Structure of Atom', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Understand atomic models chronologically' },
  { chapter: 'Classification of Elements and Periodicity in Properties', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Learn periodic trends and exceptions' },
  { chapter: 'Chemical Bonding and Molecular Structure', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Focus on VSEPR theory and hybridization' },
  { chapter: 'States of Matter', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Understand gas laws and deviations' },
  { chapter: 'Thermodynamics', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Master enthalpy, entropy, and Gibbs free energy' },
  { chapter: 'Equilibrium', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on Le Chatelier principle' },
  { chapter: 'Redox Reactions', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master oxidation number method' },
  { chapter: 'Hydrogen', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Focus on preparation and properties' },
  { chapter: 's-Block Elements', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Learn trends in group 1 and 2' },
  { chapter: 'p-Block Elements (Group 13-14)', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Focus on carbon and silicon compounds' },
  { chapter: 'Organic Chemistry: Some Basic Principles and Techniques', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Master IUPAC naming and mechanisms' },
  { chapter: 'Hydrocarbons', subject: 'Chemistry', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Understand reaction mechanisms step by step' },
  { chapter: 'Environmental Chemistry', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Focus on pollution types and control' },
];

/**
 * Analyze chapters for JEE 11th students
 */
export function analyzeJEE11thChapters(finalSignals: FinalSignals): ChapterAnalysisJEE11th[] {
  const signals = finalSignals.signalBands as any as Class11thJEESignalBands;
  const analyses: ChapterAnalysisJEE11th[] = [];
  
  // Determine base readiness from signals
  const baseReadiness = signals.overallEleventhConfidence || 50;
  const subjectReadiness = {
    Mathematics: signals.eleventhMathClarity || baseReadiness,
    Physics: signals.eleventhPhysicsClarity || baseReadiness,
    Chemistry: signals.eleventhChemistryClarity || baseReadiness,
  };
  
  for (const chapter of JEE_11TH_CHAPTERS) {
    // Calculate current readiness
    let currentReadiness = baseReadiness;
    
    // Adjust by subject
    if (chapter.subject === 'Mathematics') {
      currentReadiness = subjectReadiness.Mathematics;
    } else if (chapter.subject === 'Physics') {
      currentReadiness = subjectReadiness.Physics;
    } else {
      currentReadiness = subjectReadiness.Chemistry;
    }
    
    // Adjust by difficulty and foundation
    if (chapter.difficulty === 'hard' && baseReadiness < 60) {
      currentReadiness -= 20;
    } else if (chapter.difficulty === 'easy' && baseReadiness > 40) {
      currentReadiness += 15;
    }
    
    // Foundation chapters get bonus if foundation is strong
    if (chapter.isFoundation && signals.tenthFoundationStrength > 60) {
      currentReadiness += 10;
    }
    
    // Add some randomness
    currentReadiness += (Math.random() * 20) - 10;
    currentReadiness = Math.max(0, Math.min(100, currentReadiness));
    
    // Calculate improvement potential
    const improvementPotential = 100 - currentReadiness;
    
    // Determine priority
    let priority: 'critical' | 'high' | 'medium' | 'low';
    if (chapter.isFoundation && currentReadiness < 50) {
      priority = 'critical'; // Foundation chapters are critical
    } else if (currentReadiness < 40 && chapter.weightage >= 3) {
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
    if (chapter.isFoundation) {
      strategy = `This is a foundation chapter - absolutely crucial! 🏗️ Master this thoroughly as it builds the base for all advanced topics. Think of it as building the first floor of your JEE knowledge building - make it strong!`;
    } else if (currentReadiness < 40) {
      strategy = `Great opportunity here! 🌟 Start with NCERT basics to build strong fundamentals, then gradually move to JEE-level problems. You've got this - every expert was once a beginner!`;
    } else if (currentReadiness < 60) {
      strategy = `You're on the right track! 💪 Strengthen your concepts through regular practice. Focus on common JEE question patterns and you'll see steady improvement. Keep going!`;
    } else {
      strategy = `Excellent progress! 🎉 Maintain your strength through regular revision. Now focus on tricky JEE problems to push yourself even further. You're doing great!`;
    }
    
    analyses.push({
      chapter: chapter.chapter,
      subject: chapter.subject,
      currentReadiness: Math.round(currentReadiness),
      improvementPotential: Math.round(improvementPotential),
      scoreImpact: chapter.weightage,
      timeRequired: chapter.improvementTime,
      priority,
      strategy,
      simplificationTip: chapter.simplificationTip,
      jeeWeightage: chapter.weightage,
      isFoundationChapter: chapter.isFoundation,
      isQuickWin,
    });
  }
  
  return analyses;
}

/**
 * Get top priority chapters for JEE 11th students (focus on foundation)
 */
export function getTopPriorityChaptersJEE11th(
  chapters: ChapterAnalysisJEE11th[],
  count: number = 10
): ChapterAnalysisJEE11th[] {
  return [...chapters]
    .sort((a, b) => {
      // Foundation chapters get highest priority
      if (a.isFoundationChapter && !b.isFoundationChapter) return -1;
      if (!a.isFoundationChapter && b.isFoundationChapter) return 1;
      
      // Then by priority
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      
      // Then by score impact
      return b.scoreImpact - a.scoreImpact;
    })
    .slice(0, count);
}

/**
 * Get foundation chapters
 */
export function getFoundationChaptersJEE11th(chapters: ChapterAnalysisJEE11th[]): ChapterAnalysisJEE11th[] {
  return chapters
    .filter(ch => ch.isFoundationChapter)
    .sort((a, b) => b.scoreImpact - a.scoreImpact);
}

/**
 * Get quick win chapters
 */
export function getQuickWinChaptersJEE11th(chapters: ChapterAnalysisJEE11th[]): ChapterAnalysisJEE11th[] {
  return chapters
    .filter(ch => ch.isQuickWin)
    .sort((a, b) => b.scoreImpact - a.scoreImpact)
    .slice(0, 5);
}

