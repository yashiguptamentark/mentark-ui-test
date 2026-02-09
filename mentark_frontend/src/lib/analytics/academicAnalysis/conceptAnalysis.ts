/**
 * Concept Analysis Calculation Engine
 * 
 * Calculates concept-wise scores and analysis from academic and cognitive signals.
 */

import {
  getConceptsForSubject,
  getSubjectById,
  Concept,
} from './branchSubjects';
import {
  calculateConceptUnderstanding,
  calculateConceptProblemSolving,
  calculateConceptDecisionMaking,
  calculateCombinedConceptScore,
  getReadinessLevel,
} from './academicWeights';

export interface ConceptAnalysis {
  conceptId: string;
  conceptName: string;
  subjectId: string;
  understandingScore: number; // 0-100
  problemSolvingScore: number; // 0-100
  decisionMakingScore: number; // 0-100
  combinedScore: number; // 0-100
  readinessLevel: 'beginner' | 'working' | 'strong';
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  prerequisites?: string[];
  description?: string;
  improvementRecommendations: string[];
}

export interface ConceptAnalysisInput {
  subjectId: string;
  academicIndices: Record<string, number>;
  cognitiveIndices: Record<string, number>;
  questionResponses?: Record<string, string>; // Optional: question_id -> response
}

/**
 * Calculate concept analysis for all concepts in a subject
 */
export function calculateConceptAnalysis(
  input: ConceptAnalysisInput
): ConceptAnalysis[] {
  const subject = getSubjectById(input.subjectId);
  if (!subject) {
    return [];
  }
  
  const concepts = getConceptsForSubject(input.subjectId);
  
  return concepts.map(concept =>
    calculateConceptAnalysisForConcept(concept, subject, input)
  );
}

/**
 * Calculate analysis for a single concept
 */
function calculateConceptAnalysisForConcept(
  concept: Concept,
  subject: any,
  input: ConceptAnalysisInput
): ConceptAnalysis {
  // Calculate individual component scores
  const understandingScore = calculateConceptUnderstanding(
    input.academicIndices,
    input.cognitiveIndices
  ) * 100;
  
  const problemSolvingScore = calculateConceptProblemSolving(
    input.academicIndices,
    input.cognitiveIndices
  ) * 100;
  
  const decisionMakingScore = calculateConceptDecisionMaking(
    input.academicIndices,
    input.cognitiveIndices
  ) * 100;
  
  // Calculate combined score with difficulty adjustment
  const combinedScore = calculateCombinedConceptScore(
    understandingScore / 100,
    problemSolvingScore / 100,
    decisionMakingScore / 100,
    concept.difficultyLevel
  ) * 100;
  
  const readinessLevel = getReadinessLevel(combinedScore / 100);
  
  // Generate improvement recommendations based on scores
  const improvementRecommendations = generateImprovementRecommendations(
    understandingScore,
    problemSolvingScore,
    decisionMakingScore,
    concept.difficultyLevel
  );
  
  return {
    conceptId: concept.conceptId,
    conceptName: concept.conceptName,
    subjectId: input.subjectId,
    understandingScore: Math.round(understandingScore * 10) / 10,
    problemSolvingScore: Math.round(problemSolvingScore * 10) / 10,
    decisionMakingScore: Math.round(decisionMakingScore * 10) / 10,
    combinedScore: Math.round(combinedScore * 10) / 10,
    readinessLevel,
    difficultyLevel: concept.difficultyLevel,
    prerequisites: concept.prerequisites,
    description: concept.description,
    improvementRecommendations,
  };
}

/**
 * Generate improvement recommendations based on concept scores
 */
function generateImprovementRecommendations(
  understanding: number,
  problemSolving: number,
  decisionMaking: number,
  difficulty: 'beginner' | 'intermediate' | 'advanced'
): string[] {
  const recommendations: string[] = [];
  
  if (understanding < 70) {
    recommendations.push('Review fundamental concepts and theory');
    recommendations.push('Seek additional learning resources and examples');
  }
  
  if (problemSolving < 70) {
    recommendations.push('Practice more problem-solving exercises');
    recommendations.push('Work through step-by-step solutions');
  }
  
  if (decisionMaking < 70) {
    recommendations.push('Practice making decisions under constraints');
    recommendations.push('Review similar problem-solving strategies');
  }
  
  if (difficulty === 'advanced' && (understanding < 80 || problemSolving < 80)) {
    recommendations.push('Ensure prerequisite concepts are well-understood');
    recommendations.push('Break down complex problems into smaller parts');
  }
  
  // Add general recommendations if all scores are low
  if (understanding < 60 && problemSolving < 60 && decisionMaking < 60) {
    recommendations.push('Consider seeking additional help or tutoring');
    recommendations.push('Allocate more time for this concept');
  }
  
  // Ensure we always have at least one recommendation
  if (recommendations.length === 0) {
    recommendations.push('Continue practicing to maintain proficiency');
  }
  
  return recommendations.slice(0, 5); // Limit to 5 recommendations
}

/**
 * Get concept analysis by concept ID
 */
export function getConceptAnalysisById(
  conceptId: string,
  input: ConceptAnalysisInput
): ConceptAnalysis | null {
  // Find the subject that contains this concept
  const { getSubjectsForBranch } = require('./branchSubjects');
  
  // We need to search through all branches - this is a helper function
  // For now, we'll need the subjectId to be provided
  // In full implementation, we'd search through all subjects
  
  const subject = getSubjectById(input.subjectId);
  if (!subject) return null;
  
  const concepts = getConceptsForSubject(input.subjectId);
  const concept = concepts.find(c => c.conceptId === conceptId);
  
  if (!concept) return null;
  
  return calculateConceptAnalysisForConcept(concept, subject, input);
}

/**
 * Get concept analysis summary for a subject
 */
export function getConceptAnalysisSummary(
  analyses: ConceptAnalysis[]
): {
  totalConcepts: number;
  averageScore: number;
  topConcept: ConceptAnalysis | null;
  weakestConcept: ConceptAnalysis | null;
  strongConcepts: ConceptAnalysis[];
  weakConcepts: ConceptAnalysis[];
  averageUnderstanding: number;
  averageProblemSolving: number;
  averageDecisionMaking: number;
} {
  if (analyses.length === 0) {
    return {
      totalConcepts: 0,
      averageScore: 0,
      topConcept: null,
      weakestConcept: null,
      strongConcepts: [],
      weakConcepts: [],
      averageUnderstanding: 0,
      averageProblemSolving: 0,
      averageDecisionMaking: 0,
    };
  }
  
  const sortedByScore = [...analyses].sort((a, b) => b.combinedScore - a.combinedScore);
  const averageScore = analyses.reduce((sum, c) => sum + c.combinedScore, 0) / analyses.length;
  const averageUnderstanding = analyses.reduce((sum, c) => sum + c.understandingScore, 0) / analyses.length;
  const averageProblemSolving = analyses.reduce((sum, c) => sum + c.problemSolvingScore, 0) / analyses.length;
  const averageDecisionMaking = analyses.reduce((sum, c) => sum + c.decisionMakingScore, 0) / analyses.length;
  
  return {
    totalConcepts: analyses.length,
    averageScore: Math.round(averageScore * 10) / 10,
    topConcept: sortedByScore[0] || null,
    weakestConcept: sortedByScore[sortedByScore.length - 1] || null,
    strongConcepts: analyses.filter(c => c.readinessLevel === 'strong'),
    weakConcepts: analyses.filter(c => c.readinessLevel === 'beginner'),
    averageUnderstanding: Math.round(averageUnderstanding * 10) / 10,
    averageProblemSolving: Math.round(averageProblemSolving * 10) / 10,
    averageDecisionMaking: Math.round(averageDecisionMaking * 10) / 10,
  };
}

/**
 * Filter concepts by readiness level
 */
export function filterConceptsByReadiness(
  analyses: ConceptAnalysis[],
  level: 'beginner' | 'working' | 'strong'
): ConceptAnalysis[] {
  return analyses.filter(c => c.readinessLevel === level);
}

/**
 * Sort concepts by combined score
 */
export function sortConceptsByScore(
  analyses: ConceptAnalysis[],
  ascending: boolean = false
): ConceptAnalysis[] {
  return [...analyses].sort((a, b) => 
    ascending ? a.combinedScore - b.combinedScore : b.combinedScore - a.combinedScore
  );
}

/**
 * Get concepts needing improvement
 */
export function getConceptsNeedingImprovement(
  analyses: ConceptAnalysis[],
  threshold: number = 70
): ConceptAnalysis[] {
  return analyses.filter(c => c.combinedScore < threshold);
}

/**
 * Get concepts by difficulty level
 */
export function getConceptsByDifficulty(
  analyses: ConceptAnalysis[],
  difficulty: 'beginner' | 'intermediate' | 'advanced'
): ConceptAnalysis[] {
  return analyses.filter(c => c.difficultyLevel === difficulty);
}




