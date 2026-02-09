/**
 * Subject to Academic Index Mapping
 * 
 * Maps each subject to its primary academic index for score calculation.
 * The subject score combines the academic index with subject-specific questions.
 */

import { Branch } from './branchSubjects';

/**
 * Map subject to primary academic index
 * Each subject uses one or more academic indices for its score calculation
 */
export interface SubjectIndexMapping {
  subjectId: string;
  primaryIndex: string; // Main academic index for this subject
  secondaryIndices?: string[]; // Additional indices that contribute
  weights?: {
    primary: number; // Weight for primary index (default 0.6)
    secondary: number; // Weight for secondary indices combined (default 0.4)
    questions: number; // Weight for subject-specific questions (default 0.3 if questions exist)
  };
}

/**
 * Subject to Academic Index Mappings by Branch and Year
 * 
 * This maps each subject to its relevant academic indices.
 * The score calculation will be:
 * score = (academic_index_score * index_weight) + (question_scores * question_weight)
 */
export const SUBJECT_INDEX_MAPPINGS: Record<string, SubjectIndexMapping> = {
  // CSE Year 1
  'CSE_Y1_PROGRAMMING': {
    subjectId: 'CSE_Y1_PROGRAMMING',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_practical_application_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'CSE_Y1_MATHS': {
    subjectId: 'CSE_Y1_MATHS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'CSE_Y1_PHYSICS': {
    subjectId: 'CSE_Y1_PHYSICS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'CSE_Y1_DRAWING': {
    subjectId: 'CSE_Y1_DRAWING',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_learning_stability_index'],
    weights: { primary: 0.6, secondary: 0.1, questions: 0.3 },
  },
  
  // CSE Year 2
  'CSE_Y2_DSA': {
    subjectId: 'CSE_Y2_DSA',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_conceptual_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'CSE_Y2_OOP': {
    subjectId: 'CSE_Y2_OOP',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_practical_application_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'CSE_Y2_DBMS': {
    subjectId: 'CSE_Y2_DBMS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'CSE_Y2_WEB': {
    subjectId: 'CSE_Y2_WEB',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_learning_stability_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // CSE Year 3
  'CSE_Y3_OS': {
    subjectId: 'CSE_Y3_OS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index', 'academic_practical_application_index'],
    weights: { primary: 0.4, secondary: 0.3, questions: 0.3 },
  },
  'CSE_Y3_CN': {
    subjectId: 'CSE_Y3_CN',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_practical_application_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'CSE_Y3_ML': {
    subjectId: 'CSE_Y3_ML',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_conceptual_readiness_index', 'academic_feedback_and_adaptability_index'],
    weights: { primary: 0.4, secondary: 0.3, questions: 0.3 },
  },
  'CSE_Y3_SE': {
    subjectId: 'CSE_Y3_SE',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_problem_solving_readiness_index', 'academic_conceptual_readiness_index'],
    weights: { primary: 0.4, secondary: 0.3, questions: 0.3 },
  },
  
  // CSE Year 4
  'CSE_Y4_SYSTEM_DESIGN': {
    subjectId: 'CSE_Y4_SYSTEM_DESIGN',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_problem_solving_readiness_index', 'academic_feedback_and_adaptability_index'],
    weights: { primary: 0.4, secondary: 0.3, questions: 0.3 },
  },
  'CSE_Y4_CYBERSECURITY': {
    subjectId: 'CSE_Y4_CYBERSECURITY',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_conceptual_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // ME Year 1
  'ME_Y1_MATHS': {
    subjectId: 'ME_Y1_MATHS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ME_Y1_PHYSICS': {
    subjectId: 'ME_Y1_PHYSICS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ME_Y1_DRAWING': {
    subjectId: 'ME_Y1_DRAWING',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_learning_stability_index'],
    weights: { primary: 0.6, secondary: 0.1, questions: 0.3 },
  },
  
  // ME Year 2
  'ME_Y2_THERMO': {
    subjectId: 'ME_Y2_THERMO',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ME_Y2_SOM': {
    subjectId: 'ME_Y2_SOM',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_conceptual_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ME_Y2_MANUFACTURING': {
    subjectId: 'ME_Y2_MANUFACTURING',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_learning_stability_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // ME Year 3
  'ME_Y3_MACHINE_DESIGN': {
    subjectId: 'ME_Y3_MACHINE_DESIGN',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_practical_application_index', 'academic_conceptual_readiness_index'],
    weights: { primary: 0.4, secondary: 0.3, questions: 0.3 },
  },
  'ME_Y3_ROBOTICS': {
    subjectId: 'ME_Y3_ROBOTICS',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // ME Year 4
  'ME_Y4_ADV_MFG': {
    subjectId: 'ME_Y4_ADV_MFG',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_feedback_and_adaptability_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // ECE Year 1
  'ECE_Y1_MATHS': {
    subjectId: 'ECE_Y1_MATHS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ECE_Y1_CIRCUITS': {
    subjectId: 'ECE_Y1_CIRCUITS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ECE_Y1_DIGITAL': {
    subjectId: 'ECE_Y1_DIGITAL',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_conceptual_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // ECE Year 2
  'ECE_Y2_ANALOG': {
    subjectId: 'ECE_Y2_ANALOG',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ECE_Y2_DIGITAL': {
    subjectId: 'ECE_Y2_DIGITAL',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_conceptual_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ECE_Y2_SIGNALS': {
    subjectId: 'ECE_Y2_SIGNALS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // ECE Year 3
  'ECE_Y3_COMM': {
    subjectId: 'ECE_Y3_COMM',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_practical_application_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'ECE_Y3_VLSI': {
    subjectId: 'ECE_Y3_VLSI',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_practical_application_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // ECE Year 4
  'ECE_Y4_WIRELESS': {
    subjectId: 'ECE_Y4_WIRELESS',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_feedback_and_adaptability_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // EE Year 1
  'EE_Y1_MATHS': {
    subjectId: 'EE_Y1_MATHS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'EE_Y1_CIRCUITS': {
    subjectId: 'EE_Y1_CIRCUITS',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // EE Year 2
  'EE_Y2_MACHINES': {
    subjectId: 'EE_Y2_MACHINES',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'EE_Y2_POWER': {
    subjectId: 'EE_Y2_POWER',
    primaryIndex: 'academic_conceptual_readiness_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  'EE_Y2_CONTROL': {
    subjectId: 'EE_Y2_CONTROL',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_conceptual_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // EE Year 3
  'EE_Y3_POWER_ADV': {
    subjectId: 'EE_Y3_POWER_ADV',
    primaryIndex: 'academic_problem_solving_readiness_index',
    secondaryIndices: ['academic_conceptual_readiness_index', 'academic_practical_application_index'],
    weights: { primary: 0.4, secondary: 0.3, questions: 0.3 },
  },
  'EE_Y3_POWER_ELEC': {
    subjectId: 'EE_Y3_POWER_ELEC',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_problem_solving_readiness_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
  
  // EE Year 4
  'EE_Y4_SMART_GRID': {
    subjectId: 'EE_Y4_SMART_GRID',
    primaryIndex: 'academic_practical_application_index',
    secondaryIndices: ['academic_feedback_and_adaptability_index'],
    weights: { primary: 0.5, secondary: 0.2, questions: 0.3 },
  },
};

/**
 * Get mapping for a subject
 */
export function getSubjectIndexMapping(subjectId: string): SubjectIndexMapping | null {
  return SUBJECT_INDEX_MAPPINGS[subjectId] || null;
}

/**
 * Get all mappings for a branch and year
 */
export function getMappingsForBranchYear(
  branch: Branch,
  year: 1 | 2 | 3 | 4
): SubjectIndexMapping[] {
  const prefix = `${branch}_Y${year}_`;
  return Object.values(SUBJECT_INDEX_MAPPINGS).filter(
    mapping => mapping.subjectId.startsWith(prefix)
  );
}

