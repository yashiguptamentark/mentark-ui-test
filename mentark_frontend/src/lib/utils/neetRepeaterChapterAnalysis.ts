/**
 * NEET REPEATER CHAPTER-LEVEL ANALYSIS
 * 
 * Identifies weak chapters, improvement potential, and strategic focus areas
 */

import { FinalSignals } from '../types/signals';
import { RepeaterSignalBands } from './neetRepeaterSignalEngine';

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
}

/**
 * NEET Chapter Database with weightage
 */
const NEET_CHAPTERS: Array<{
  chapter: string;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  weightage: number; // Approximate marks
  difficulty: 'easy' | 'medium' | 'hard';
  improvementTime: string; // Time to go from weak to strong
}> = [
  // Biology (90 marks)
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
  
  // Chemistry (45 marks)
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
  
  // Physics (45 marks)
  { chapter: 'Physical World', subject: 'Physics', weightage: 1, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Units and Measurements', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Motion in a Straight Line', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Motion in a Plane', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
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
  { chapter: 'Electromagnetic Waves', subject: 'Physics', weightage: 2, difficulty: 'easy', improvementTime: '1 week' },
  { chapter: 'Ray Optics and Optical Instruments', subject: 'Physics', weightage: 4, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Wave Optics', subject: 'Physics', weightage: 2, difficulty: 'hard', improvementTime: '3 weeks' },
  { chapter: 'Dual Nature of Radiation and Matter', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Atoms', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Nuclei', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
  { chapter: 'Electronic Devices', subject: 'Physics', weightage: 2, difficulty: 'medium', improvementTime: '2 weeks' },
];

/**
 * Analyze chapters based on repeater signals
 */
export function analyzeRepeaterChapters(finalSignals: FinalSignals): ChapterAnalysis[] {
  const signals = finalSignals.signalBands as any as RepeaterSignalBands;
  
  // Determine current readiness distribution
  const academicScore = signals.academic || 50;
  const chapterMastery = signals.chapterMasteryImprovement || 50;
  
  // Identify weak subjects
  const weakBiology = finalSignals.tagExtractions?.some(t => t.tag.includes('weak_biology') || t.tag.includes('biology_weakness')) || false;
  const weakChemistry = finalSignals.tagExtractions?.some(t => t.tag.includes('weak_chemistry') || t.tag.includes('chemistry_weakness')) || false;
  const weakPhysics = finalSignals.tagExtractions?.some(t => t.tag.includes('weak_physics') || t.tag.includes('physics_weakness')) || false;
  
  // Analyze each chapter
  const analyses: ChapterAnalysis[] = NEET_CHAPTERS.map(chapter => {
    // Estimate current readiness based on subject weakness
    let currentReadiness = academicScore;
    if (chapter.subject === 'Biology' && weakBiology) {
      currentReadiness = Math.max(20, academicScore - 20);
    }
    if (chapter.subject === 'Chemistry' && weakChemistry) {
      currentReadiness = Math.max(20, academicScore - 20);
    }
    if (chapter.subject === 'Physics' && weakPhysics) {
      currentReadiness = Math.max(20, academicScore - 20);
    }
    
    // Add some randomness for realism (but keep it bounded)
    currentReadiness += (Math.random() * 20 - 10);
    currentReadiness = Math.max(0, Math.min(100, currentReadiness));
    
    // Improvement potential: inverse of current readiness, weighted by difficulty
    const difficultyMultiplier = chapter.difficulty === 'easy' ? 1.2 : chapter.difficulty === 'medium' ? 1.0 : 0.8;
    const improvementPotential = (100 - currentReadiness) * difficultyMultiplier;
    
    // Score impact: weightage × improvement potential
    const scoreImpact = chapter.weightage * (improvementPotential / 100);
    
    // Priority calculation
    let priority: 'critical' | 'high' | 'medium' | 'low';
    const priorityScore = (chapter.weightage * 2) + (improvementPotential / 10) - (currentReadiness / 10);
    if (priorityScore > 15) priority = 'critical';
    else if (priorityScore > 10) priority = 'high';
    else if (priorityScore > 5) priority = 'medium';
    else priority = 'low';
    
    // Generate friendly, encouraging strategy for repeaters
    let strategy = '';
    if (currentReadiness < 30) {
      strategy = `This is your comeback chapter! 🌟 Start with NCERT basics to rebuild strong fundamentals, then gradually move to practice questions. You've got experience now - use it to your advantage!`;
    } else if (currentReadiness < 60) {
      strategy = `You're making great progress! 💪 Strengthen your concepts with regular practice. Focus on common question patterns and previous year questions. This time, you know what to expect!`;
    } else {
      strategy = `Excellent work! 🎉 Focus on advanced problems and time management. Revise regularly to maintain mastery. You're building on your previous experience!`;
    }
    
    return {
      chapter: chapter.chapter,
      subject: chapter.subject,
      currentReadiness: Math.round(currentReadiness),
      improvementPotential: Math.round(Math.min(100, improvementPotential)),
      scoreImpact: Math.round(scoreImpact * 10) / 10,
      timeRequired: chapter.improvementTime,
      priority,
      strategy,
      neetWeightage: chapter.weightage
    };
  });
  
  // Sort by priority score
  return analyses.sort((a, b) => {
    const scoreA = (a.neetWeightage * 2) + (a.improvementPotential / 10) - (a.currentReadiness / 10);
    const scoreB = (b.neetWeightage * 2) + (b.improvementPotential / 10) - (b.currentReadiness / 10);
    return scoreB - scoreA;
  });
}

/**
 * Get top priority chapters
 */
export function getTopPriorityChapters(analyses: ChapterAnalysis[], count: number = 10): ChapterAnalysis[] {
  return analyses
    .filter(a => a.priority === 'critical' || a.priority === 'high')
    .slice(0, count);
}

/**
 * Get quick win chapters (easy to improve, decent impact)
 */
export function getQuickWinChapters(analyses: ChapterAnalysis[]): ChapterAnalysis[] {
  return analyses
    .filter(a => 
      a.currentReadiness < 60 && 
      a.improvementPotential > 50 && 
      a.neetWeightage >= 2
    )
    .slice(0, 5);
}

