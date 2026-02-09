/**
 * NEET 11TH FOUNDATION IMPROVEMENT PLAN
 * 
 * Generates detailed plans for strengthening 10th foundation and 11th concepts:
 * - 10th foundation gaps identification and filling
 * - 11th concept clarity improvement
 * - Subject-wise action plans (Biology, Chemistry, Physics)
 * - Quick wins identification
 */

import { FinalSignals } from '../types/signals';
import { Class11thSignalBands } from './neet11thSignalEngine';
import { NEET11thPsychologyProfile } from './neet11thPsychologyAnalyzer';
import { NEET11thContext } from './neet11thContextBuilder';
import { calculateNEETSubjectScores } from './subjectScoreCalculator';

export interface NEETFoundationGap {
  area: string; // "Cell Biology", "Basic Chemistry", "Mechanics"
  currentLevel: string;
  targetLevel: string;
  actionItems: string[];
  timeRequired: string;
  priority: 'critical' | 'high' | 'medium';
  integrationWith11th: string;
}

export interface NEETConceptClarityArea {
  topic: string; // "Human Physiology", "Organic Reactions", "Thermodynamics"
  currentClarity: number; // 0-100
  targetClarity: number;
  improvementStrategy: string[];
  timeRequired: string;
  foundationDependency: string; // Which 10th concepts it depends on
}

export interface NEETFoundationSubjectPlan {
  currentScore: number;
  targetScore: number;
  foundationGaps: NEETFoundationGap[];
  conceptClarityAreas: NEETConceptClarityArea[];
  priority: 'critical' | 'high' | 'medium';
  strategy: string;
}

export interface NEET11thFoundationPlan {
  tenthFoundation: {
    overallStrength: number;
    gaps: NEETFoundationGap[];
    strengths: string[];
    buildingStrategy: string;
    timeAllocation: string;
  };
  eleventhConcepts: {
    overallProgress: number;
    clarityAreas: NEETConceptClarityArea[];
    improvementStrategy: string;
  };
  subjectPlans: {
    biology: NEETFoundationSubjectPlan;
    chemistry: NEETFoundationSubjectPlan;
    physics: NEETFoundationSubjectPlan;
  };
  quickWins: Array<{
    area: string;
    subject: 'Biology' | 'Chemistry' | 'Physics';
    currentLevel: number;
    targetLevel: number;
    timeRequired: string;
    foundationType: '10th' | '11th';
  }>;
}

/**
 * Common 10th foundation areas (NEET: Biology, Chemistry, Physics)
 */
const TENTH_FOUNDATION_AREAS: Record<'Biology' | 'Chemistry' | 'Physics', string[]> = {
  Biology: ['Cell Biology', 'Basic Physiology', 'Plant Kingdom', 'Animal Kingdom', 'Human Body'],
  Chemistry: ['Chemical Bonding', 'Acids and Bases', 'Periodic Table', 'Chemical Reactions', 'Stoichiometry'],
  Physics: ['Mechanics', 'Light', 'Electricity', 'Magnetism', 'Heat']
};

/**
 * Common 11th concept areas (NEET: Biology, Chemistry, Physics)
 */
const ELEVENTH_CONCEPT_AREAS: Record<'Biology' | 'Chemistry' | 'Physics', string[]> = {
  Biology: ['The Living World', 'Plant Kingdom', 'Animal Kingdom', 'Cell Structure', 'Biomolecules'],
  Chemistry: ['Some Basic Concepts', 'Structure of Atom', 'Classification', 'Chemical Bonding', 'States of Matter'],
  Physics: ['Units and Measurements', 'Motion', 'Laws of Motion', 'Work, Energy, Power', 'Rotational Motion']
};

/**
 * Generate foundation gaps (NEET-specific)
 */
function generateFoundationGaps(
  subject: 'Biology' | 'Chemistry' | 'Physics',
  signals: FinalSignals,
  context: NEET11thContext
): NEETFoundationGap[] {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  const gaps: NEETFoundationGap[] = [];
  
  // Determine retention level
  let retention = 50;
  if (subject === 'Biology') {
    retention = signals_typed.tenthBiologyRetention || 50;
  } else if (subject === 'Chemistry') {
    retention = signals_typed.tenthChemistryRetention || 50;
  } else {
    retention = signals_typed.tenthPhysicsRetention || 50;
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
          `Review ${area} concepts from 10th NCERT`,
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
 * Generate concept clarity areas (NEET-specific)
 */
function generateConceptClarityAreas(
  subject: 'Biology' | 'Chemistry' | 'Physics',
  signals: FinalSignals
): NEETConceptClarityArea[] {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  const areas: NEETConceptClarityArea[] = [];
  
  // Determine clarity
  let clarity = 50;
  if (subject === 'Biology') {
    clarity = signals_typed.eleventhBiologyClarity || 50;
  } else if (subject === 'Chemistry') {
    clarity = signals_typed.eleventhChemistryClarity || 50;
  } else {
    clarity = signals_typed.eleventhPhysicsClarity || 50;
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
          `Study ${topic} concepts deeply from NCERT`,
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
 * Generate subject plan (NEET: Biology, Chemistry, Physics)
 */
function generateSubjectPlan(
  subject: 'Biology' | 'Chemistry' | 'Physics',
  signals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext
): NEETFoundationSubjectPlan {
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  const subjectScores = calculateNEETSubjectScores(signals);
  
  const currentScore = subject === 'Biology' ? subjectScores.Biology :
                      subject === 'Chemistry' ? subjectScores.Chemistry :
                      subjectScores.Physics;
  
  const targetScore = Math.min(100, Math.round(currentScore + 20));
  
  // Foundation gaps
  const foundationGaps = generateFoundationGaps(subject, signals, context);
  
  // Concept clarity areas
  const conceptClarityAreas = generateConceptClarityAreas(subject, signals);
  
  // Priority (Biology is critical for NEET)
  let priority: 'critical' | 'high' | 'medium' = subject === 'Biology' ? 'high' : 'medium';
  if (currentScore < 40 || foundationGaps.some(g => g.priority === 'critical')) {
    priority = 'critical';
  } else if (currentScore < 60 || foundationGaps.length > 0) {
    priority = 'high';
  }
  
  // Strategy
  let strategy = '';
  if (foundationGaps.length > 0) {
    strategy = `Strengthen 10th foundation first, then focus on 11th concepts. Priority: ${foundationGaps[0].area}.`;
    if (subject === 'Biology') {
      strategy += ' Focus on NCERT for Biology.';
    }
  } else {
    strategy = `Focus on 11th concept clarity and deep understanding. Build on strong 10th foundation.`;
    if (subject === 'Biology') {
      strategy += ' Prioritize NCERT mastery for Biology.';
    }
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
 * Identify quick wins (NEET-specific)
 */
function identifyQuickWins(
  signals: FinalSignals,
  context: NEET11thContext
): NEET11thFoundationPlan['quickWins'] {
  const quickWins: NEET11thFoundationPlan['quickWins'] = [];
  const signals_typed = signals.signalBands as any as Class11thSignalBands;
  
  // Quick wins from foundation
  if (context.foundationContext.tenthBaseStrength === 'weak') {
    // Easy 10th topics to strengthen
    quickWins.push({
      area: 'Basic Cell Biology',
      subject: 'Biology',
      currentLevel: 40,
      targetLevel: 70,
      timeRequired: '1-2 weeks',
      foundationType: '10th'
    });
    
    quickWins.push({
      area: 'Periodic Table Basics',
      subject: 'Chemistry',
      currentLevel: 40,
      targetLevel: 70,
      timeRequired: '1-2 weeks',
      foundationType: '10th'
    });
    
    quickWins.push({
      area: 'Basic Mechanics',
      subject: 'Physics',
      currentLevel: 40,
      targetLevel: 70,
      timeRequired: '1-2 weeks',
      foundationType: '10th'
    });
  }
  
  // Quick wins from 11th concepts
  if (signals_typed.eleventhBiologyClarity < 60) {
    quickWins.push({
      area: 'The Living World',
      subject: 'Biology',
      currentLevel: Math.round(signals_typed.eleventhBiologyClarity),
      targetLevel: Math.min(100, Math.round(signals_typed.eleventhBiologyClarity + 25)),
      timeRequired: '1 week',
      foundationType: '11th'
    });
  }
  
  return quickWins.slice(0, 5);
}

/**
 * Main function: Generate NEET 11th foundation plan
 */
export function generateNEET11thFoundationPlan(
  finalSignals: FinalSignals,
  psychology: NEET11thPsychologyProfile,
  context: NEET11thContext
): NEET11thFoundationPlan {
  const signals_typed = finalSignals.signalBands as any as Class11thSignalBands;
  
  // 10th foundation
  const foundationStrength = signals_typed.tenthFoundationStrength || 50;
  const foundationGaps = [
    ...generateFoundationGaps('Biology', finalSignals, context),
    ...generateFoundationGaps('Chemistry', finalSignals, context),
    ...generateFoundationGaps('Physics', finalSignals, context)
  ];
  
  const strengths: string[] = [];
  if (signals_typed.tenthBiologyRetention > 70) strengths.push('10th Biology');
  if (signals_typed.tenthChemistryRetention > 70) strengths.push('10th Chemistry');
  if (signals_typed.tenthPhysicsRetention > 70) strengths.push('10th Physics');
  
  // 11th concepts
  const biologyProgress = signals_typed.eleventhBiologyProgress || 50;
  const chemistryProgress = signals_typed.eleventhChemistryProgress || 50;
  const physicsProgress = signals_typed.eleventhPhysicsProgress || 50;
  const overallProgress = Math.round((biologyProgress + chemistryProgress + physicsProgress) / 3);
  
  const clarityAreas = [
    ...generateConceptClarityAreas('Biology', finalSignals),
    ...generateConceptClarityAreas('Chemistry', finalSignals),
    ...generateConceptClarityAreas('Physics', finalSignals)
  ];
  
  // Subject plans
  const subjectPlans = {
    biology: generateSubjectPlan('Biology', finalSignals, psychology, context),
    chemistry: generateSubjectPlan('Chemistry', finalSignals, psychology, context),
    physics: generateSubjectPlan('Physics', finalSignals, psychology, context)
  };
  
  // Quick wins
  const quickWins = identifyQuickWins(finalSignals, context);
  
  return {
    tenthFoundation: {
      overallStrength: Math.round(foundationStrength),
      gaps: foundationGaps.slice(0, 10),
      strengths,
      buildingStrategy: context.foundationContext.buildingStrategy,
      timeAllocation: context.foundationContext.tenthBaseStrength === 'weak' ? '30% of daily study time' :
                     context.foundationContext.tenthBaseStrength === 'moderate' ? '15% of daily study time' :
                     '10% for maintenance'
    },
    eleventhConcepts: {
      overallProgress: Math.round(overallProgress),
      clarityAreas: clarityAreas.slice(0, 10),
      improvementStrategy: 'Focus on NCERT textbooks, build conceptual clarity, practice problems, and connect with 10th foundation.'
    },
    subjectPlans,
    quickWins
  };
}


