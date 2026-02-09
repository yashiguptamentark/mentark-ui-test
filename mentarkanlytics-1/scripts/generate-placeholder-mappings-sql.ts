/**
 * Generate SQL for placeholder question mappings
 * This script generates INSERT statements for all placeholder mappings
 */

import { Branch, getSubjectsForBranchYear } from '../src/lib/analytics/academicAnalysis/branchSubjects';

type QuestionMapping = {
  questionId: string;
  subjectId: string;
  conceptId?: string;
  weight: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
};

function getPlaceholderQuestionMappings(
  branch: Branch,
  year: 1 | 2 | 3 | 4
): QuestionMapping[] {
  const mappings: QuestionMapping[] = [];
  const subjects = getSubjectsForBranchYear(branch, year);
  
  if (subjects.length === 0) {
    return mappings;
  }
  
  const questionsPerSubject = Math.floor(10 / subjects.length);
  const remainingQuestions = 10 % subjects.length;
  
  let questionIndex = 1;
  
  subjects.forEach((subject, subjectIndex) => {
    const numQuestions = questionsPerSubject + (subjectIndex < remainingQuestions ? 1 : 0);
    
    for (let i = 0; i < numQuestions && questionIndex <= 10; i++) {
      const questionId = `${branch}_Y${year}_Q${questionIndex}`;
      
      if (subject.concepts.length > 0) {
        const conceptIndex = i % subject.concepts.length;
        const concept = subject.concepts[conceptIndex];
        
        mappings.push({
          questionId,
          subjectId: subject.subjectId,
          conceptId: concept.conceptId,
          weight: 1.0 / numQuestions,
          difficulty: subject.difficultyLevel,
        });
      } else {
        mappings.push({
          questionId,
          subjectId: subject.subjectId,
          weight: 1.0 / numQuestions,
          difficulty: subject.difficultyLevel,
        });
      }
      
      questionIndex++;
    }
  });
  
  return mappings;
}

function generateSQL(): string {
  const branches: Branch[] = ['CSE', 'ME', 'ECE', 'EE'];
  const years: (1 | 2 | 3 | 4)[] = [1, 2, 3, 4];
  
  const inserts: string[] = [];
  
  for (const branch of branches) {
    for (const year of years) {
      const mappings = getPlaceholderQuestionMappings(branch, year);
      
      for (const mapping of mappings) {
        const conceptIdValue = mapping.conceptId 
          ? `'${mapping.conceptId}'` 
          : 'NULL';
        
        inserts.push(
          `INSERT INTO academic_question_mappings (question_id, subject_id, concept_id, weight, difficulty) ` +
          `VALUES ('${mapping.questionId}', '${mapping.subjectId}', ${conceptIdValue}, ${mapping.weight}, '${mapping.difficulty}') ` +
          `ON CONFLICT (question_id, subject_id, COALESCE(concept_id, '')) DO UPDATE SET ` +
          `weight = EXCLUDED.weight, difficulty = EXCLUDED.difficulty, updated_at = NOW();`
        );
      }
    }
  }
  
  return inserts.join('\n');
}

// Generate and output SQL
const sql = generateSQL();
console.log('-- Placeholder Question Mappings SQL');
console.log('-- Generated automatically - DO NOT EDIT');
console.log('-- This seeds placeholder mappings for all branches and years\n');
console.log(sql);
