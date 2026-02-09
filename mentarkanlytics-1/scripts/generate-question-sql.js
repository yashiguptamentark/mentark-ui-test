/**
 * Generate SQL for all diagnostic questions
 * This script reads the TypeScript question files and generates INSERT statements
 */

const fs = require('fs');
const path = require('path');

const questionFiles = [
  { file: 'jee-12th-diagnostic-questions.ts', examType: 'jee', classLevel: '12th', prefix: 'j', count: 50 },
  { file: 'jee-11th-diagnostic-questions.ts', examType: 'jee', classLevel: '11th', prefix: 'f', count: 40 },
  { file: 'jee-repeater-diagnostic-questions.ts', examType: 'jee', classLevel: 'repeater', prefix: 'q', count: 40 },
  { file: 'neet-12th-diagnostic-questions.ts', examType: 'neet', classLevel: '12th', prefix: 'c', count: 38 },
  { file: 'neet-11th-diagnostic-questions.ts', examType: 'neet', classLevel: '11th', prefix: 'f', count: 40 },
  { file: 'neet-repeater-diagnostic-questions.ts', examType: 'neet', classLevel: 'repeater', prefix: 'r', count: 40 },
];

function escapeSQL(str) {
  return str.replace(/'/g, "''");
}

function generateQuestionSQL(question, examType, classLevel) {
  const questionId = question.id;
  const questionText = escapeSQL(question.question);
  const category = escapeSQL(question.category);
  const branch = examType === 'jee' ? 'jee' : 'neet';
  const year = classLevel === '12th' ? 12 : classLevel === '11th' ? 11 : null;
  
  return `('${questionId}', '${questionText}', '${category}', 'diagnostic', '${branch}', ${year || 'NULL'}, 1)`;
}

function generateOptionSQL(question, examType) {
  const questionId = question.id;
  const options = question.options;
  const sql = [];
  
  options.forEach((option, index) => {
    const optionId = `${questionId}-${String.fromCharCode(65 + index)}`; // A, B, C, D, E...
    const label = String.fromCharCode(65 + index);
    const optionText = escapeSQL(option.label);
    
    sql.push(`('${optionId}', '${questionId}', '${label}', '${optionText}', ${index + 1})`);
  });
  
  return sql;
}

// Since we can't easily parse TypeScript in Node, let's create a manual mapping
// For now, let's create SQL for a few sample questions and then expand

console.log('This script would generate SQL for all questions');
console.log('For now, using direct SQL migrations via MCP');

