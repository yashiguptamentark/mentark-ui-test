/**
 * Generate SQL Migration for JEE 12th Possibility Questions
 * 
 * This script reads questions-12th.ts and generates SQL INSERT statements
 * Run: node scripts/generate-jee-12th-migration.js > database/migrations/094_insert_jee_12th_possibility_questions.sql
 */

const fs = require('fs');
const path = require('path');

// Read the TypeScript file
const questionsFile = path.join(__dirname, '..', 'src', 'lib', 'possibility', 'jee', 'questions-12th.ts');
const content = fs.readFileSync(questionsFile, 'utf-8');

// Extract questions array content
const arrayMatch = content.match(/export const jeePossibilityQuestions12th:.*?=\s*\[([\s\S]*)\];/);
if (!arrayMatch) {
  console.error('Could not find questions array');
  process.exit(1);
}

const arrayContent = arrayMatch[1];

// Parse questions
const questions = [];
const questionRegex = /\{\s*id:\s*"([^"]+)",\s*section:\s*"([^"]+)",\s*prompt:\s*"([^"]+)",\s*(?:isMultiSelect:\s*(true|false),)?\s*options:\s*\[([\s\S]*?)\]\s*\}/g;

let match;
let displayOrder = 0;
let currentSection = '';

while ((match = questionRegex.exec(arrayContent)) !== null) {
  const [, id, section, prompt, isMultiSelect, optionsContent] = match;
  const isMulti = isMultiSelect === 'true';
  
  // Track section order
  if (section !== currentSection) {
    displayOrder = 0;
    currentSection = section;
  }
  
  // Parse options
  const options = [];
  const optionRegex = /\{\s*id:\s*"([^"]+)",\s*label:\s*"([^"]+)",\s*signalImpacts:\s*\{([^}]+)\}\s*\}/g;
  let optionMatch;
  let optionOrder = 0;
  
  while ((optionMatch = optionRegex.exec(optionsContent)) !== null) {
    const [, optId, label, impactsContent] = optionMatch;
    
    // Parse signal impacts
    const signalImpacts = {};
    const impactRegex = /(\w+):\s*(-?\d+)/g;
    let impactMatch;
    
    while ((impactMatch = impactRegex.exec(impactsContent)) !== null) {
      signalImpacts[impactMatch[1]] = parseInt(impactMatch[2], 10);
    }
    
    options.push({
      id: optId,
      label: label.replace(/\\"/g, '"').replace(/'/g, "''"), // Escape for SQL
      signalImpacts,
      displayOrder: optionOrder++
    });
  }
  
  questions.push({
    id,
    section,
    prompt: prompt.replace(/'/g, "''"), // Escape for SQL
    isMultiSelect: isMulti,
    options,
    displayOrder: displayOrder++
  });
}

// Generate SQL
console.log('-- =====================================================');
console.log('-- MIGRATION 094: Insert JEE 12th Possibility Questions');
console.log('-- Purpose: Insert all 55 JEE 12th possibility questions and options');
console.log('-- =====================================================');
console.log('');
console.log(`-- Total: ${questions.length} questions, ${questions.reduce((sum, q) => sum + q.options.length, 0)} options`);
console.log('');

// Insert questions
console.log('-- =====================================================');
console.log('-- SECTION 1: INSERT QUESTIONS');
console.log('-- =====================================================');
console.log('');

questions.forEach((q, index) => {
  const multiSelect = q.isMultiSelect ? 'true' : 'false';
  console.log(`-- Q${q.id}: ${q.section}`);
  console.log(`INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES`);
  console.log(`  ('${q.id}', 'jee', '12th', '${q.section.replace(/'/g, "''")}', '${q.prompt}', ${multiSelect}, ${q.displayOrder}, 1, true)`);
  console.log(`ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET`);
  console.log(`  section = EXCLUDED.section,`);
  console.log(`  prompt = EXCLUDED.prompt,`);
  console.log(`  is_multi_select = EXCLUDED.is_multi_select,`);
  console.log(`  display_order = EXCLUDED.display_order,`);
  console.log(`  updated_at = NOW();`);
  console.log('');
});

// Insert options
console.log('-- =====================================================');
console.log('-- SECTION 2: INSERT OPTIONS');
console.log('-- =====================================================');
console.log('');

questions.forEach((q) => {
  q.options.forEach((opt) => {
    const signalImpactsJson = JSON.stringify(opt.signalImpacts).replace(/'/g, "''");
    console.log(`-- Q${q.id} Option ${opt.id}`);
    console.log(`INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES`);
    console.log(`  ('${opt.id}', 'jee', '12th', '${q.id}', '${opt.label}', ${opt.displayOrder}, '${signalImpactsJson}'::jsonb)`);
    console.log(`ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET`);
    console.log(`  label = EXCLUDED.label,`);
    console.log(`  display_order = EXCLUDED.display_order,`);
    console.log(`  signal_impacts = EXCLUDED.signal_impacts;`);
    console.log('');
  });
});

console.log('-- =====================================================');
console.log('-- MIGRATION COMPLETE');
console.log('-- =====================================================');
console.log(`-- Total Questions: ${questions.length}`);
console.log(`-- Total Options: ${questions.reduce((sum, q) => sum + q.options.length, 0)}`);
console.log(`-- Multi-select Questions: ${questions.filter(q => q.isMultiSelect).length}`);
console.log('-- =====================================================');







