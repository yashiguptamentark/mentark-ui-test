/**
 * JEE 11TH FOUNDATION IMPROVEMENT PLAN
 * 
 * Generates detailed plans for strengthening 10th foundation and 11th concepts:
 * - 10th foundation gaps identification and filling
 * - 11th concept clarity improvement
 * - Subject-wise action plans
 * - Quick wins identification
 */

import { FinalSignals } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';
import { JEE11thPsychologyProfile } from './jee11thPsychologyAnalyzer';
import { JEE11thContext } from './jee11thContextBuilder';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface FoundationGap {
  area: string; // "Algebra", "Geometry", "Mechanics", "Chemical Bonding"
  currentLevel: string;
  targetLevel: string;
  actionItems: string[];
  timeRequired: string;
  priority: 'critical' | 'high' | 'medium';
  integrationWith11th: string;
}

export interface ConceptClarityArea {
  topic: string; // "Calculus", "Electromagnetism", "Organic Reactions"
  currentClarity: number; // 0-100
  targetClarity: number;
  improvementStrategy: string[];
  timeRequired: string;
  foundationDependency: string; // Which 10th concepts it depends on
}

export interface FoundationSubjectPlan {
  currentScore: number;
  targetScore: number;
  foundationGaps: FoundationGap[];
  conceptClarityAreas: ConceptClarityArea[];
  priority: 'critical' | 'high' | 'medium';
  strategy: string;
}

export interface JEE11thFoundationPlan {
  tenthFoundation: {
    overallStrength: number;
    gaps: FoundationGap[];
    strengths: string[];
    buildingStrategy: string;
    timeAllocation: string;
  };
  eleventhConcepts: {
    overallProgress: number;
    clarityAreas: ConceptClarityArea[];
    improvementStrategy: string;
  };
  subjectPlans: {
    mathematics: FoundationSubjectPlan;
    physics: FoundationSubjectPlan;
    chemistry: FoundationSubjectPlan;
  };
  quickWins: Array<{
    area: string;
    subject: 'Mathematics' | 'Physics' | 'Chemistry';
    currentLevel: number;
    targetLevel: number;
    timeRequired: string;
    foundationType: '10th' | '11th';
  }>;
}

/**
 * Common 10th foundation areas
 */
const TENTH_FOUNDATION_AREAS: Record<'Mathematics' | 'Physics' | 'Chemistry', string[]> = {
  Mathematics: ['Algebra', 'Geometry', 'Trigonometry', 'Coordinate Geometry', 'Number Systems'],
  Physics: ['Mechanics', 'Light', 'Electricity', 'Magnetism', 'Heat'],
  Chemistry: ['Chemical Bonding', 'Acids and Bases', 'Periodic Table', 'Chemical Reactions', 'Stoichiometry']
};

/**
 * Common 11th concept areas
 */
const ELEVENTH_CONCEPT_AREAS: Record<'Mathematics' | 'Physics' | 'Chemistry', string[]> = {
  Mathematics: ['Sets and Relations', 'Trigonometry', 'Coordinate Geometry', 'Limits', 'Derivatives'],
  Physics: ['Units and Measurements', 'Motion', 'Laws of Motion', 'Work, Energy, Power', 'Rotational Motion'],
  Chemistry: ['Some Basic Concepts', 'Structure of Atom', 'Classification', 'Chemical Bonding', 'States of Matter']
};

/**
 * Generate foundation gaps
 */
function generateFoundationGaps(
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  signals: FinalSignals,
  context: JEE11thContext
): FoundationGap[] {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  const gaps: FoundationGap[] = [];
  
  // Determine retention level
  let retention = 50;
  if (subject === 'Mathematics') {
    retention = signals_typed.tenthMathRetention || 50;
  } else if (subject === 'Physics') {
    retention = signals_typed.tenthPhysicsRetention || 50;
  } else {
    retention = signals_typed.tenthChemistryRetention || 50;
  }
  
  // If retention is low, identify gaps
  if (retention < 60) {
    const areas = TENTH_FOUNDATION_AREAS[subject].slice(0, 3);
    
    for (const area of areas) {
      const currentLevel = retention < 40 ? `Weak (${Math.round(retention)}%)` :
                          retention < 60 ? `Moderate (${Math.round(retention)}%)` :
                          `Fair (${Math.round(retention)}%)`;
      
      gaps.push({
        area,
        currentLevel,
        targetLevel: `Strong (${Math.min(100, Math.round(retention + 30))}%)`,
        actionItems: [
          `Review ${area} concepts from 10th`,
          `Solve 10th-level ${area} problems`,
          `Connect ${area} with 11th learning`
        ],
        timeRequired: '2-3 weeks',
        priority: retention < 40 ? 'critical' : 'high',
        integrationWith11th: `Use ${area} foundation to understand related 11th topics better`
      });
    }
  }
  
  return gaps;
}

/**
 * Generate concept clarity areas
 */
function generateConceptClarityAreas(
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  signals: FinalSignals
): ConceptClarityArea[] {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  const areas: ConceptClarityArea[] = [];
  
  // Determine clarity
  let clarity = 50;
  if (subject === 'Mathematics') {
    clarity = signals_typed.eleventhMathClarity || 50;
  } else if (subject === 'Physics') {
    clarity = signals_typed.eleventhPhysicsClarity || 50;
  } else {
    clarity = signals_typed.eleventhChemistryClarity || 50;
  }
  
  // Identify areas needing clarity
  if (clarity < 70) {
    const topics = ELEVENTH_CONCEPT_AREAS[subject].slice(0, 3);
    
    for (const topic of topics) {
      areas.push({
        topic,
        currentClarity: Math.round(clarity),
        targetClarity: Math.min(100, Math.round(clarity + 25)),
        improvementStrategy: [
          `Study ${topic} concepts deeply`,
          `Solve conceptual problems`,
          `Practice application-based questions`,
          `Revise related 10th concepts`
        ],
        timeRequired: '2-3 weeks',
        foundationDependency: `Depends on 10th ${subject} foundation`
      });
    }
  }
  
  return areas;
}

/**
 * Generate subject plan
 */
function generateSubjectPlan(
  subject: 'Mathematics' | 'Physics' | 'Chemistry',
  signals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext
): FoundationSubjectPlan {
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  const subjectScores = calculateJEESubjectScores(signals);
  
  const currentScore = subject === 'Mathematics' ? subjectScores.Mathematics :
                      subject === 'Physics' ? subjectScores.Physics :
                      subjectScores.Chemistry;
  
  const targetScore = Math.min(100, Math.round(currentScore + 20));
  
  // Foundation gaps
  const foundationGaps = generateFoundationGaps(subject, signals, context);
  
  // Concept clarity areas
  const conceptClarityAreas = generateConceptClarityAreas(subject, signals);
  
  // Priority
  let priority: 'critical' | 'high' | 'medium' = 'medium';
  if (currentScore < 40 || foundationGaps.some(g => g.priority === 'critical')) {
    priority = 'critical';
  } else if (currentScore < 60 || foundationGaps.length > 0) {
    priority = 'high';
  }
  
  // Strategy
  let strategy = '';
  if (foundationGaps.length > 0) {
    strategy = `Strengthen 10th foundation first, then focus on 11th concepts. Priority: ${foundationGaps[0].area}`;
  } else {
    strategy = `Focus on 11th concept clarity and deep understanding. Build on strong 10th foundation.`;
  }
  
  return {
    currentScore: Math.round(currentScore),
    targetScore: Math.round(targetScore),
    foundationGaps: foundationGaps.slice(0, 5),
    conceptClarityAreas: conceptClarityAreas.slice(0, 5),
    priority,
    strategy
  };
}

/**
 * Identify quick wins
 */
function identifyQuickWins(
  signals: FinalSignals,
  context: JEE11thContext
): JEE11thFoundationPlan['quickWins'] {
  const quickWins: JEE11thFoundationPlan['quickWins'] = [];
  
  // Quick wins from foundation
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    // Easy 10th topics to strengthen
    quickWins.push({
      area: 'Basic Algebra',
      subject: 'Mathematics',
      currentLevel: 40,
      targetLevel: 70,
      timeRequired: '2 weeks',
      foundationType: '10th'
    });
    
    quickWins.push({
      area: 'Basic Mechanics',
      subject: 'Physics',
      currentLevel: 40,
      targetLevel: 70,
      timeRequired: '2 weeks',
      foundationType: '10th'
    });
  }
  
  // Quick wins from 11th concepts
  const signals_typed = signals.signalBands as any as Class11thJEESignalBands;
  if (signals_typed.eleventhMathClarity < 60) {
    quickWins.push({
      area: 'Sets and Relations',
      subject: 'Mathematics',
      currentLevel: 50,
      targetLevel: 80,
      timeRequired: '1 week',
      foundationType: '11th'
    });
  }
  
  return quickWins.slice(0, 3);
}

/**
 * Main function: Generate JEE 11th foundation improvement plan
 */
export function generateJEE11thFoundationPlan(
  finalSignals: FinalSignals,
  psychology: JEE11thPsychologyProfile,
  context: JEE11thContext
): JEE11thFoundationPlan {
  const signals_typed = finalSignals.signalBands as any as Class11thJEESignalBands;
  
  // 10th foundation
  const foundationStrength = signals_typed.tenthFoundationStrength || 50;
  const foundationGaps: FoundationGap[] = [];
  
  // Collect gaps from all subjects
  const mathGaps = generateFoundationGaps('Mathematics', finalSignals, context);
  const physicsGaps = generateFoundationGaps('Physics', finalSignals, context);
  const chemistryGaps = generateFoundationGaps('Chemistry', finalSignals, context);
  foundationGaps.push(...mathGaps, ...physicsGaps, ...chemistryGaps);
  
  // Strengths
  const strengths: string[] = [];
  if (signals_typed.tenthMathRetention > 70) strengths.push('10th Mathematics');
  if (signals_typed.tenthPhysicsRetention > 70) strengths.push('10th Physics');
  if (signals_typed.tenthChemistryRetention > 70) strengths.push('10th Chemistry');
  
  // Building strategy
  const buildingStrategy = context.foundationContext.buildingStrategy;
  const timeAllocation = context.foundationContext.tenthBaseStrength === 'weak'
    ? '30% of daily study time'
    : context.foundationContext.tenthBaseStrength === 'moderate'
    ? '15% of daily study time'
    : '10% for maintenance';
  
  // 11th concepts
  const mathClarity = signals_typed.eleventhMathClarity || 50;
  const physicsClarity = signals_typed.eleventhPhysicsClarity || 50;
  const chemistryClarity = signals_typed.eleventhChemistryClarity || 50;
  const overallProgress = Math.round((mathClarity + physicsClarity + chemistryClarity) / 3);
  
  // Collect clarity areas
  const clarityAreas: ConceptClarityArea[] = [];
  clarityAreas.push(...generateConceptClarityAreas('Mathematics', finalSignals));
  clarityAreas.push(...generateConceptClarityAreas('Physics', finalSignals));
  clarityAreas.push(...generateConceptClarityAreas('Chemistry', finalSignals));
  
  const improvementStrategy = 'Focus on deep understanding. Connect 11th concepts with 10th foundation. Practice conceptual problems.';
  
  // Subject plans
  const mathematicsPlan = generateSubjectPlan('Mathematics', finalSignals, psychology, context);
  const physicsPlan = generateSubjectPlan('Physics', finalSignals, psychology, context);
  const chemistryPlan = generateSubjectPlan('Chemistry', finalSignals, psychology, context);
  
  // Quick wins
  const quickWins = identifyQuickWins(finalSignals, context);
  
  return {
    tenthFoundation: {
      overallStrength: Math.round(foundationStrength),
      gaps: foundationGaps.slice(0, 8),
      strengths,
      buildingStrategy,
      timeAllocation
    },
    eleventhConcepts: {
      overallProgress,
      clarityAreas: clarityAreas.slice(0, 8),
      improvementStrategy
    },
    subjectPlans: {
      mathematics: mathematicsPlan,
      physics: physicsPlan,
      chemistry: chemistryPlan
    },
    quickWins
  };
}


