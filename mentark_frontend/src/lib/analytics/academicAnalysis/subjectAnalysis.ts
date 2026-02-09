/**
 * Subject Analysis Calculation Engine
 * 
 * Calculates subject-wise scores and analysis from academic and cognitive signals.
 */

import {
  getSubjectsForBranchYear,
  getSubjectById,
  Branch,
  Subject,
} from './branchSubjects';
import {
  getReadinessLevel,
} from './academicWeights';
import {
  calculateSubjectScore as calculateSubjectScoreFromIndices,
  calculateSubjectScoreSync as calculateSubjectScoreFromIndicesSync,
  CalculatedSubjectScore,
} from './subjectScoreCalculator';
import { getSubjectIndexMapping } from './subjectIndexMapping';

export interface SubjectAnalysis {
  subjectId: string;
  subjectName: string;
  overallScore: number; // 0-100
  readinessLevel: 'beginner' | 'working' | 'strong';
  strengths: string[];
  improvementAreas: string[];
  conceptCount: number;
  conceptBreakdown: Array<{
    conceptId: string;
    conceptName: string;
    score: number;
  }>;
  description?: string;
}

export interface SubjectAnalysisInput {
  branch: Branch;
  year: 1 | 2 | 3 | 4;
  academicIndices: Record<string, number>;
  cognitiveIndices: Record<string, number>;
  questionResponses?: Record<string, string>; // Optional: question_id -> response
}

/**
 * Calculate subject analysis for all subjects in a branch/year (async version)
 * 
 * @param input - Subject analysis input parameters
 * @returns Array of subject analyses
 */
export async function calculateSubjectAnalysis(
  input: SubjectAnalysisInput
): Promise<SubjectAnalysis[]> {
  const subjects = getSubjectsForBranchYear(input.branch, input.year);
  
  // Calculate all subjects in parallel for better performance
  const analyses = await Promise.all(
    subjects.map(subject => calculateSubjectAnalysisForSubject(subject, input))
  );
  
  return analyses;
}

/**
 * Synchronous version for backward compatibility
 * Uses in-memory mappings only (no database query)
 * 
 * @deprecated Use calculateSubjectAnalysis() instead for database support
 */
export function calculateSubjectAnalysisSync(
  input: SubjectAnalysisInput
): SubjectAnalysis[] {
  const subjects = getSubjectsForBranchYear(input.branch, input.year);
  
  return subjects.map(subject =>
    calculateSubjectAnalysisForSubjectSync(subject, input)
  );
}

/**
 * Calculate analysis for a single subject (async version)
 * 
 * @param subject - Subject to analyze
 * @param input - Subject analysis input parameters
 * @returns Subject analysis result
 */
async function calculateSubjectAnalysisForSubject(
  subject: Subject,
  input: SubjectAnalysisInput
): Promise<SubjectAnalysis> {
  // Calculate subject score using index + question combination (with database support)
  const calculatedScore = await calculateSubjectScoreFromIndices({
    subjectId: subject.subjectId,
    academicIndices: input.academicIndices,
    questionResponses: input.questionResponses,
    branch: input.branch,
  });
  
  const overallScore = calculatedScore.score;
  const readinessLevel = calculatedScore.readinessLevel;
  
  // Get subject index mapping to determine primary index
  const mapping = getSubjectIndexMapping(subject.subjectId);
  const primaryIndexName = mapping?.primaryIndex || 'academic_conceptual_readiness_index';
  
  // Calculate concept breakdown
  const conceptBreakdown = subject.concepts.map(concept => {
    // Use overall score as base for concept scores
    const conceptScore = overallScore * 0.95; // Slight adjustment
    
    return {
      conceptId: concept.conceptId,
      conceptName: concept.conceptName,
      score: conceptScore,
    };
  });
  
  // Determine strengths and improvement areas based on scores
  const strengths: string[] = [];
  const improvementAreas: string[] = [];
  
  // Use the primary index to determine strengths
  const primaryIndexScore = input.academicIndices[primaryIndexName] || 0;
  
  if (primaryIndexScore >= 0.7) {
    const indexLabel = primaryIndexName
      .replace(/academic_|_index/g, '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
    strengths.push(`Strong ${indexLabel}`);
  }
  
  if (overallScore >= 70) {
    strengths.push('Good subject understanding');
  }
  
  if (primaryIndexScore < 0.7) {
    const indexLabel = primaryIndexName
      .replace(/academic_|_index/g, '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
    improvementAreas.push(`Improve ${indexLabel}`);
  }
  
  if (overallScore < 70) {
    improvementAreas.push('Need more practice and application');
  }
  
  // Add default if empty
  if (strengths.length === 0 && overallScore >= 70) {
    strengths.push('Strong foundational understanding');
  }
  
  if (improvementAreas.length === 0 && overallScore < 70) {
    improvementAreas.push('Need more practice and application');
  }
  
  return {
    subjectId: subject.subjectId,
    subjectName: subject.subjectName,
    overallScore: Math.round(overallScore * 10) / 10,
    readinessLevel,
    strengths,
    improvementAreas,
    conceptCount: subject.concepts.length,
    conceptBreakdown,
    description: subject.description,
  };
}

/**
 * Get subject analysis summary (aggregated stats)
 */
export function getSubjectAnalysisSummary(
  analyses: SubjectAnalysis[]
): {
  totalSubjects: number;
  averageScore: number;
  topSubject: SubjectAnalysis | null;
  weakestSubject: SubjectAnalysis | null;
  strongSubjects: SubjectAnalysis[];
  weakSubjects: SubjectAnalysis[];
} {
  if (analyses.length === 0) {
    return {
      totalSubjects: 0,
      averageScore: 0,
      topSubject: null,
      weakestSubject: null,
      strongSubjects: [],
      weakSubjects: [],
    };
  }
  
  const sortedByScore = [...analyses].sort((a, b) => b.overallScore - a.overallScore);
  const averageScore = analyses.reduce((sum, s) => sum + s.overallScore, 0) / analyses.length;
  
  return {
    totalSubjects: analyses.length,
    averageScore: Math.round(averageScore * 10) / 10,
    topSubject: sortedByScore[0] || null,
    weakestSubject: sortedByScore[sortedByScore.length - 1] || null,
    strongSubjects: analyses.filter(s => s.readinessLevel === 'strong'),
    weakSubjects: analyses.filter(s => s.readinessLevel === 'beginner'),
  };
}

/**
 * Get subject analysis by subject ID (async version)
 * 
 * @param subjectId - Subject identifier
 * @param input - Subject analysis input parameters
 * @returns Subject analysis or null if subject not found
 */
export async function getSubjectAnalysisById(
  subjectId: string,
  input: SubjectAnalysisInput
): Promise<SubjectAnalysis | null> {
  const subject = getSubjectById(subjectId);
  if (!subject) return null;
  
  return await calculateSubjectAnalysisForSubject(subject, input);
}

/**
 * Synchronous version for backward compatibility
 * 
 * @deprecated Use getSubjectAnalysisById() instead
 */
export function getSubjectAnalysisByIdSync(
  subjectId: string,
  input: SubjectAnalysisInput
): SubjectAnalysis | null {
  const subject = getSubjectById(subjectId);
  if (!subject) return null;
  
  return calculateSubjectAnalysisForSubjectSync(subject, input);
}

/**
 * Synchronous version of calculateSubjectAnalysisForSubject
 * 
 * @deprecated Use calculateSubjectAnalysisForSubject() instead
 */
function calculateSubjectAnalysisForSubjectSync(
  subject: Subject,
  input: SubjectAnalysisInput
): SubjectAnalysis {
  // Calculate subject score using sync version (no database query)
  const calculatedScore = calculateSubjectScoreFromIndicesSync({
    subjectId: subject.subjectId,
    academicIndices: input.academicIndices,
    questionResponses: input.questionResponses,
    branch: input.branch,
  });
  
  const overallScore = calculatedScore.score;
  const readinessLevel = calculatedScore.readinessLevel;
  
  // Get subject index mapping to determine primary index
  const mapping = getSubjectIndexMapping(subject.subjectId);
  const primaryIndexName = mapping?.primaryIndex || 'academic_conceptual_readiness_index';
  
  // Calculate concept breakdown
  const conceptBreakdown = subject.concepts.map(concept => {
    const conceptScore = overallScore * 0.95;
    return {
      conceptId: concept.conceptId,
      conceptName: concept.conceptName,
      score: conceptScore,
    };
  });
  
  // Determine strengths and improvement areas
  const strengths: string[] = [];
  const improvementAreas: string[] = [];
  
  const primaryIndexScore = input.academicIndices[primaryIndexName] || 0;
  
  if (primaryIndexScore >= 0.7) {
    const indexLabel = primaryIndexName
      .replace(/academic_|_index/g, '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
    strengths.push(`Strong ${indexLabel}`);
  }
  
  if (overallScore >= 70) {
    strengths.push('Good subject understanding');
  }
  
  if (primaryIndexScore < 0.7) {
    const indexLabel = primaryIndexName
      .replace(/academic_|_index/g, '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
    improvementAreas.push(`Improve ${indexLabel}`);
  }
  
  if (overallScore < 70) {
    improvementAreas.push('Need more practice and application');
  }
  
  if (strengths.length === 0 && overallScore >= 70) {
    strengths.push('Strong foundational understanding');
  }
  
  if (improvementAreas.length === 0 && overallScore < 70) {
    improvementAreas.push('Need more practice and application');
  }
  
  return {
    subjectId: subject.subjectId,
    subjectName: subject.subjectName,
    overallScore: Math.round(overallScore * 10) / 10,
    readinessLevel,
    strengths,
    improvementAreas,
    conceptCount: subject.concepts.length,
    conceptBreakdown,
    description: subject.description,
  };
}

/**
 * Filter subjects by readiness level
 */
export function filterSubjectsByReadiness(
  analyses: SubjectAnalysis[],
  level: 'beginner' | 'working' | 'strong'
): SubjectAnalysis[] {
  return analyses.filter(s => s.readinessLevel === level);
}

/**
 * Sort subjects by score
 */
export function sortSubjectsByScore(
  analyses: SubjectAnalysis[],
  ascending: boolean = false
): SubjectAnalysis[] {
  return [...analyses].sort((a, b) => 
    ascending ? a.overallScore - b.overallScore : b.overallScore - a.overallScore
  );
}

/**
 * Get subjects needing improvement (score < threshold)
 */
export function getSubjectsNeedingImprovement(
  analyses: SubjectAnalysis[],
  threshold: number = 70
): SubjectAnalysis[] {
  return analyses.filter(s => s.overallScore < threshold);
}

