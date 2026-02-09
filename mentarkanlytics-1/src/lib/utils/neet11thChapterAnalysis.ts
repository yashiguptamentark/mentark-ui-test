/**
 * NEET 11TH STUDENTS CHAPTER-LEVEL ANALYSIS
 * 
 * Early prioritization and smart focus for Class 11 students.
 * Focus: Identify which chapters to focus on early, simplification strategies,
 * and building foundation smartly.
 */

import { FinalSignals } from '../types/signals';
import { Class11thSignalBands } from './neet11thSignalEngine';

export interface ChapterAnalysis11th {
  chapter: string;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  currentReadiness: number; // 0-100
  improvementPotential: number; // 0-100
  scoreImpact: number; // Marks this chapter can contribute
  timeRequired: string; // Estimated time to master
  priority: 'critical' | 'high' | 'medium' | 'low';
  strategy: string;
  simplificationTip: string; // How to simplify this chapter
  neetWeightage: number; // Approximate marks in NEET
  isFoundationChapter: boolean; // Important for building base
  isQuickWin: boolean; // Can be mastered quickly
}

/**
 * NEET 11th Chapter Database (focus on 11th syllabus)
 */
const NEET_11TH_CHAPTERS: Array<{
  chapter: string;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  weightage: number;
  difficulty: 'easy' | 'medium' | 'hard';
  improvementTime: string;
  isFoundation: boolean;
  simplificationTip: string;
}> = [
  // Biology 11th (Foundation chapters)
  { chapter: 'The Living World', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Focus on classification hierarchy and nomenclature basics' },
  { chapter: 'Biological Classification', subject: 'Biology', weightage: 3, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Use mnemonics for kingdom characteristics' },
  { chapter: 'Plant Kingdom', subject: 'Biology', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Focus on life cycles and key differences' },
  { chapter: 'Animal Kingdom', subject: 'Biology', weightage: 4, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Learn classification based on body plans' },
  { chapter: 'Morphology of Flowering Plants', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Use diagrams and real examples' },
  { chapter: 'Anatomy of Flowering Plants', subject: 'Biology', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Focus on tissue types and their functions' },
  { chapter: 'Structural Organisation in Animals', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Compare with plant organization' },
  { chapter: 'Cell: The Unit of Life', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Master cell organelles and their functions' },
  { chapter: 'Biomolecules', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Understand structure-function relationships' },
  { chapter: 'Cell Cycle and Cell Division', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Focus on mitosis vs meiosis differences' },
  { chapter: 'Transport in Plants', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Understand transport mechanisms step by step' },
  { chapter: 'Mineral Nutrition', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Learn essential elements and their roles' },
  { chapter: 'Photosynthesis in Higher Plants', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Break down into light and dark reactions' },
  { chapter: 'Respiration in Plants', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Compare with animal respiration' },
  { chapter: 'Plant Growth and Development', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Focus on plant hormones and their effects' },
  { chapter: 'Digestion and Absorption', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Follow food through digestive system' },
  { chapter: 'Breathing and Exchange of Gases', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Understand gas exchange mechanisms' },
  { chapter: 'Body Fluids and Circulation', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Master heart structure and blood flow' },
  { chapter: 'Excretory Products and their Elimination', subject: 'Biology', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Focus on nephron structure and function' },
  { chapter: 'Locomotion and Movement', subject: 'Biology', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Learn muscle types and bone structure' },
  { chapter: 'Neural Control and Coordination', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Break down nervous system step by step' },
  { chapter: 'Chemical Coordination and Integration', subject: 'Biology', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on hormone functions and feedback' },
  
  // Chemistry 11th
  { chapter: 'Some Basic Concepts of Chemistry', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Master mole concept and stoichiometry' },
  { chapter: 'Structure of Atom', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Understand atomic models chronologically' },
  { chapter: 'Classification of Elements and Periodicity in Properties', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Learn periodic trends and exceptions' },
  { chapter: 'Chemical Bonding and Molecular Structure', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Focus on VSEPR theory and hybridization' },
  { chapter: 'States of Matter', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Understand gas laws and deviations' },
  { chapter: 'Thermodynamics', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Master enthalpy, entropy, and Gibbs free energy' },
  { chapter: 'Equilibrium', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on Le Chatelier principle' },
  { chapter: 'Redox Reactions', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master oxidation number method' },
  { chapter: 'Hydrogen', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Focus on preparation and properties' },
  { chapter: 's-Block Elements', subject: 'Chemistry', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Learn trends in group 1 and 2' },
  { chapter: 'p-Block Elements (Group 13-14)', subject: 'Chemistry', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Focus on carbon and silicon compounds' },
  { chapter: 'Organic Chemistry: Some Basic Principles and Techniques', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Master IUPAC naming and mechanisms' },
  { chapter: 'Hydrocarbons', subject: 'Chemistry', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Understand reaction mechanisms step by step' },
  { chapter: 'Environmental Chemistry', subject: 'Chemistry', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: false, simplificationTip: 'Focus on pollution types and control' },
  
  // Physics 11th
  { chapter: 'Physical World', subject: 'Physics', weightage: 1, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Understand scope and excitement of physics' },
  { chapter: 'Units and Measurements', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week', isFoundation: true, simplificationTip: 'Master significant figures and errors' },
  { chapter: 'Motion in a Straight Line', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Focus on equations of motion' },
  { chapter: 'Motion in a Plane', subject: 'Physics', weightage: 3, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: true, simplificationTip: 'Break down into components' },
  { chapter: 'Laws of Motion', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: true, simplificationTip: 'Master free body diagrams' },
  { chapter: 'Work, Energy and Power', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Understand work-energy theorem' },
  { chapter: 'System of Particles and Rotational Motion', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on center of mass and moment of inertia' },
  { chapter: 'Gravitation', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master universal law and orbital motion' },
  { chapter: 'Mechanical Properties of Solids', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Understand stress, strain, and moduli' },
  { chapter: 'Mechanical Properties of Fluids', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master Pascal law and Bernoulli principle' },
  { chapter: 'Thermal Properties of Matter', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Focus on heat transfer mechanisms' },
  { chapter: 'Thermodynamics', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Understand laws of thermodynamics' },
  { chapter: 'Kinetic Theory', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks', isFoundation: false, simplificationTip: 'Master kinetic theory assumptions' },
  { chapter: 'Oscillations', subject: 'Physics', weightage: 2, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Focus on SHM equations and energy' },
  { chapter: 'Waves', subject: 'Physics', weightage: 3, difficulty: 'hard', improvementTime: '3 weeks', isFoundation: false, simplificationTip: 'Understand wave equation and superposition' },
];

/**
 * Analyze chapters for 11th students
 */
export function analyze11thChapters(finalSignals: FinalSignals): ChapterAnalysis11th[] {
  const signals = finalSignals.signalBands as any as Class11thSignalBands;
  const analyses: ChapterAnalysis11th[] = [];
  
  // Determine base readiness from signals
  const baseReadiness = signals.overallEleventhConfidence || 50;
  const subjectReadiness = {
    Biology: signals.eleventhBiologyClarity || baseReadiness,
    Chemistry: signals.eleventhChemistryClarity || baseReadiness,
    Physics: signals.eleventhPhysicsClarity || baseReadiness,
  };
  
  for (const chapter of NEET_11TH_CHAPTERS) {
    // Calculate current readiness
    let currentReadiness = baseReadiness;
    
    // Adjust by subject
    if (chapter.subject === 'Biology') {
      currentReadiness = subjectReadiness.Biology;
    } else if (chapter.subject === 'Chemistry') {
      currentReadiness = subjectReadiness.Chemistry;
    } else {
      currentReadiness = subjectReadiness.Physics;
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
      strategy = `This is a foundation chapter - perfect for building your strong base! 🌟 Master this thoroughly as it builds the foundation for advanced topics. You're setting yourself up for success!`;
    } else if (currentReadiness < 40) {
      strategy = `Great opportunity here! 💪 Build strong fundamentals by starting with NCERT basics, then gradually move to practice questions. Every expert was once a beginner - you've got this!`;
    } else if (currentReadiness < 60) {
      strategy = `You're on the right track! 🎯 Strengthen your concepts through regular practice. Focus on common question patterns and you'll see steady improvement!`;
    } else {
      strategy = `Excellent progress! 🌟 Maintain your mastery through regular revision. Focus on tricky questions to stay sharp and confident!`;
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
      neetWeightage: chapter.weightage,
      isFoundationChapter: chapter.isFoundation,
      isQuickWin,
    });
  }
  
  return analyses;
}

/**
 * Get top priority chapters for 11th students (focus on foundation)
 */
export function getTopPriorityChapters11th(
  chapters: ChapterAnalysis11th[],
  count: number = 10
): ChapterAnalysis11th[] {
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
export function getFoundationChapters11th(chapters: ChapterAnalysis11th[]): ChapterAnalysis11th[] {
  return chapters
    .filter(ch => ch.isFoundationChapter)
    .sort((a, b) => b.scoreImpact - a.scoreImpact);
}

/**
 * Get quick win chapters
 */
export function getQuickWinChapters11th(chapters: ChapterAnalysis11th[]): ChapterAnalysis11th[] {
  return chapters
    .filter(ch => ch.isQuickWin)
    .sort((a, b) => b.scoreImpact - a.scoreImpact)
    .slice(0, 5);
}

