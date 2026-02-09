/**
 * Script to transfer all diagnostic questions to Supabase
 * Reads all question files and generates SQL migration
 */

import fs from 'fs';
import path from 'path';

// Question file paths
const questionFiles = [
  { file: 'jee-12th-diagnostic-questions.ts', examType: 'jee', classLevel: '12th', prefix: 'j' },
  { file: 'jee-11th-diagnostic-questions.ts', examType: 'jee', classLevel: '11th', prefix: 'f' },
  { file: 'jee-repeater-diagnostic-questions.ts', examType: 'jee', classLevel: 'repeater', prefix: 'q' },
  { file: 'neet-12th-diagnostic-questions.ts', examType: 'neet', classLevel: '12th', prefix: 'c' },
  { file: 'neet-11th-diagnostic-questions.ts', examType: 'neet', classLevel: '11th', prefix: 'f' },
  { file: 'neet-repeater-diagnostic-questions.ts', examType: 'neet', classLevel: 'repeater', prefix: 'r' },
];

interface Question {
  id: string;
  question: string;
  type: string;
  options: Array<{
    label: string;
    value: string;
    tags: string[];
  }>;
  category: string;
  module: string;
  section: string;
}

function extractQuestionsFromFile(filePath: string): Question[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Extract the questions array using regex
  const arrayMatch = content.match(/export const \w+DiagnosticQuestions: Question\[\] = \[([\s\S]*?)\];/);
  if (!arrayMatch) {
    console.error(`Could not extract questions from ${filePath}`);
    return [];
  }
  
  // Parse the array content - this is a simplified parser
  // For production, you might want to use a proper TypeScript parser
  const questions: Question[] = [];
  const questionBlocks = arrayMatch[1].split(/\{[\s\S]*?id:\s*"[^"]+"/);
  
  // More robust parsing needed - let's use eval in a safe way or proper parser
  // For now, we'll need to manually structure this
  
  return questions;
}

// Since parsing TypeScript files is complex, let's create the SQL directly
// based on the structure we know

console.log('Generating SQL migration for diagnostic questions...');

