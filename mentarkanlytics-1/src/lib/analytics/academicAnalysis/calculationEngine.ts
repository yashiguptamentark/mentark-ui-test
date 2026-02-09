/**
 * Academic Analysis Calculation Engine
 * 
 * Main entry point for calculating subject-wise and concept-wise academic analysis.
 * Combines all the calculation logic from subject and concept analysis modules.
 */

import { Branch, mapStreamToBranch } from './branchSubjects';
import {
  calculateSubjectAnalysis,
  calculateSubjectAnalysisSync,
  SubjectAnalysis,
  SubjectAnalysisInput,
  getSubjectAnalysisSummary,
} from './subjectAnalysis';
import {
  calculateConceptAnalysis,
  ConceptAnalysis,
  ConceptAnalysisInput,
  getConceptAnalysisSummary,
} from './conceptAnalysis';

export interface AcademicAnalysisResult {
  branch: Branch;
  year: 1 | 2 | 3 | 4;
  subjects: SubjectAnalysis[];
  subjectSummary: {
    totalSubjects: number;
    averageScore: number;
    topSubject: SubjectAnalysis | null;
    weakestSubject: SubjectAnalysis | null;
    strongSubjects: SubjectAnalysis[];
    weakSubjects: SubjectAnalysis[];
  };
  concepts?: ConceptAnalysis[]; // Optional: only if specific subject requested
  conceptSummary?: {
    totalConcepts: number;
    averageScore: number;
    topConcept: ConceptAnalysis | null;
    weakestConcept: ConceptAnalysis | null;
    strongConcepts: ConceptAnalysis[];
    weakConcepts: ConceptAnalysis[];
  };
}

/**
 * Calculate complete academic analysis for a branch and year (async version)
 * 
 * @param branch - Engineering branch
 * @param year - Academic year
 * @param academicIndices - Academic index values
 * @param cognitiveIndices - Cognitive index values
 * @param questionResponses - Question responses (optional)
 * @returns Academic analysis result
 */
export async function calculateAcademicAnalysis(
  branch: Branch,
  year: 1 | 2 | 3 | 4,
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>,
  questionResponses?: Record<string, string>
): Promise<AcademicAnalysisResult> {
  const input: SubjectAnalysisInput = {
    branch,
    year,
    academicIndices,
    cognitiveIndices,
    questionResponses,
  };
  
  // Calculate subject analyses (async - with database support)
  const subjects = await calculateSubjectAnalysis(input);
  const subjectSummary = getSubjectAnalysisSummary(subjects);
  
  return {
    branch,
    year,
    subjects,
    subjectSummary,
  };
}

/**
 * Synchronous version for backward compatibility
 * Uses in-memory mappings only (no database query)
 * 
 * @deprecated Use calculateAcademicAnalysis() instead for database support
 */
export function calculateAcademicAnalysisSync(
  branch: Branch,
  year: 1 | 2 | 3 | 4,
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>,
  questionResponses?: Record<string, string>
): AcademicAnalysisResult {
  const input: SubjectAnalysisInput = {
    branch,
    year,
    academicIndices,
    cognitiveIndices,
    questionResponses,
  };
  
  // Calculate subject analyses (sync version)
  const subjects = calculateSubjectAnalysisSync(input);
  const subjectSummary = getSubjectAnalysisSummary(subjects);
  
  return {
    branch,
    year,
    subjects,
    subjectSummary,
  };
}

/**
 * Calculate academic analysis with concept breakdown for a specific subject (async version)
 * 
 * @param branch - Engineering branch
 * @param year - Academic year
 * @param subjectId - Subject identifier
 * @param academicIndices - Academic index values
 * @param cognitiveIndices - Cognitive index values
 * @param questionResponses - Question responses (optional)
 * @returns Academic analysis result with concept breakdown
 */
export async function calculateAcademicAnalysisWithConcepts(
  branch: Branch,
  year: 1 | 2 | 3 | 4,
  subjectId: string,
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>,
  questionResponses?: Record<string, string>
): Promise<AcademicAnalysisResult & { concepts: ConceptAnalysis[]; conceptSummary: any }> {
  // Get subject analysis (async)
  const subjectAnalysis = await calculateAcademicAnalysis(
    branch,
    year,
    academicIndices,
    cognitiveIndices,
    questionResponses
  );
  
  // Calculate concept analysis for the specific subject
  const conceptInput: ConceptAnalysisInput = {
    subjectId,
    academicIndices,
    cognitiveIndices,
    questionResponses,
  };
  
  const concepts = calculateConceptAnalysis(conceptInput);
  const conceptSummary = getConceptAnalysisSummary(concepts);
  
  return {
    ...subjectAnalysis,
    concepts,
    conceptSummary,
  };
}

/**
 * Calculate academic analysis from stream ID (converts stream to branch) - async version
 * 
 * @param streamId - Stream identifier
 * @param year - Academic year
 * @param academicIndices - Academic index values
 * @param cognitiveIndices - Cognitive index values
 * @param questionResponses - Question responses (optional)
 * @returns Academic analysis result or null if stream not found
 */
export async function calculateAcademicAnalysisFromStream(
  streamId: string,
  year: 1 | 2 | 3 | 4,
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>,
  questionResponses?: Record<string, string>
): Promise<AcademicAnalysisResult | null> {
  const branch = mapStreamToBranch(streamId);
  
  if (!branch) {
    return null;
  }
  
  return await calculateAcademicAnalysis(
    branch,
    year,
    academicIndices,
    cognitiveIndices,
    questionResponses
  );
}

/**
 * Get academic analysis for multiple subjects (async version)
 * 
 * @param branch - Engineering branch
 * @param year - Academic year
 * @param subjectIds - Array of subject IDs to analyze
 * @param academicIndices - Academic index values
 * @param cognitiveIndices - Cognitive index values
 * @param questionResponses - Question responses (optional)
 * @returns Analysis for requested subjects with concepts
 */
export async function calculateMultiSubjectAnalysis(
  branch: Branch,
  year: 1 | 2 | 3 | 4,
  subjectIds: string[],
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>,
  questionResponses?: Record<string, string>
): Promise<{
  subjects: SubjectAnalysis[];
  concepts: Map<string, ConceptAnalysis[]>;
}> {
  const fullAnalysis = await calculateAcademicAnalysis(
    branch,
    year,
    academicIndices,
    cognitiveIndices,
    questionResponses
  );
  
  // Filter to requested subjects
  const requestedSubjects = fullAnalysis.subjects.filter(s =>
    subjectIds.includes(s.subjectId)
  );
  
  // Calculate concepts for each subject
  const conceptsMap = new Map<string, ConceptAnalysis[]>();
  
  requestedSubjects.forEach(subject => {
    const conceptInput: ConceptAnalysisInput = {
      subjectId: subject.subjectId,
      academicIndices,
      cognitiveIndices,
      questionResponses,
    };
    
    const concepts = calculateConceptAnalysis(conceptInput);
    conceptsMap.set(subject.subjectId, concepts);
  });
  
  return {
    subjects: requestedSubjects,
    concepts: conceptsMap,
  };
}

/**
 * Calculate improvement priority scores for subjects
 * Higher score = higher priority for improvement
 */
export function calculateImprovementPriorities(
  subjects: SubjectAnalysis[]
): Array<SubjectAnalysis & { improvementPriority: number }> {
  return subjects.map(subject => {
    // Priority based on:
    // 1. Low score (higher priority)
    // 2. Number of concepts (more concepts = more impact)
    // 3. Number of improvement areas
    
    const scoreFactor = (100 - subject.overallScore) / 100; // 0 to 1, higher for lower scores
    const conceptFactor = Math.min(subject.conceptCount / 10, 1); // Normalize to 0-1
    const improvementFactor = Math.min(subject.improvementAreas.length / 5, 1); // Normalize to 0-1
    
    const improvementPriority = (
      scoreFactor * 0.5 +
      conceptFactor * 0.3 +
      improvementFactor * 0.2
    ) * 100;
    
    return {
      ...subject,
      improvementPriority: Math.round(improvementPriority * 10) / 10,
    };
  }).sort((a, b) => b.improvementPriority - a.improvementPriority);
}

/**
 * Get readiness distribution (how many subjects at each level)
 */
export function getReadinessDistribution(
  subjects: SubjectAnalysis[]
): {
  strong: number;
  working: number;
  beginner: number;
  percentages: {
    strong: number;
    working: number;
    beginner: number;
  };
} {
  const strong = subjects.filter(s => s.readinessLevel === 'strong').length;
  const working = subjects.filter(s => s.readinessLevel === 'working').length;
  const beginner = subjects.filter(s => s.readinessLevel === 'beginner').length;
  const total = subjects.length;
  
  return {
    strong,
    working,
    beginner,
    percentages: {
      strong: total > 0 ? Math.round((strong / total) * 100) : 0,
      working: total > 0 ? Math.round((working / total) * 100) : 0,
      beginner: total > 0 ? Math.round((beginner / total) * 100) : 0,
    },
  };
}




