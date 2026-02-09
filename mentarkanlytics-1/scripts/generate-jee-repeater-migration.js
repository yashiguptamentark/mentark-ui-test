/**
 * Generate SQL Migration for JEE Repeater Possibility Questions
 * 
 * This script reads questions-repeater.ts and generates a SQL migration file
 * Run: node scripts/generate-jee-repeater-migration.js
 */

const fs = require('fs');
const path = require('path');

const questionsFile = path.join(__dirname, '..', 'src', 'lib', 'possibility', 'jee', 'questions-repeater.ts');
const outputFile = path.join(__dirname, '..', 'database', 'migrations', '095_insert_jee_repeater_possibility_questions.sql');

// Read the questions file
const content = fs.readFileSync(questionsFile, 'utf-8');

// Extract the array export - handle type annotation
let arrayMatch = content.match(/export const jeePossibilityQuestionsRepeater\s*:\s*JEEPossibilityQuestion\[\]\s*=\s*\[([\s\S]*)\];/);
if (!arrayMatch) {
  // Try without type annotation
  arrayMatch = content.match(/export const jeePossibilityQuestionsRepeater\s*=\s*\[([\s\S]*)\];/);
}
if (!arrayMatch) {
  console.error('Could not find jeePossibilityQuestionsRepeater export');
  // Debug: show what we found
  const exportMatch = content.match(/export const \w+QuestionsRepeater[^]{0,200}/);
  if (exportMatch) {
    console.error('Found export pattern:', exportMatch[0].substring(0, 100));
  }
  process.exit(1);
}

const arrayContent = arrayMatch[1];

// Parse questions
const questions = [];
const questionRegex = /\{\s*id:\s*"([^"]+)",\s*section:\s*"([^"]+)",\s*prompt:\s*"([^"]+)",\s*(?:isMultiSelect:\s*(true|false),)?\s*options:\s*\[([\s\S]*?)\]\s*\}/g;

let match;
let order = 0;
let currentSection = '';

while ((match = questionRegex.exec(arrayContent)) !== null) {
  const [, id, section, prompt, isMultiSelect, optionsContent] = match;
  const isMulti = isMultiSelect === 'true';
  
  // Track section order
  if (section !== currentSection) {
    order = 0;
    currentSection = section;
  }
  
  // Parse options
  const options = [];
  const optionRegex = /\{\s*id:\s*"([^"]+)",\s*label:\s*"([^"]+)",\s*signalImpacts:\s*\{([^}]*)\}\s*\}/g;
  let optMatch;
  let optOrder = 0;
  
  while ((optMatch = optionRegex.exec(optionsContent)) !== null) {
    const [, optId, optLabel, signalImpactsStr] = optMatch;
    
    // Parse signal impacts
    const signalImpacts = {};
    const signalRegex = /(\w+):\s*(-?\d+)/g;
    let sigMatch;
    while ((sigMatch = signalRegex.exec(signalImpactsStr)) !== null) {
      signalImpacts[sigMatch[1]] = parseInt(sigMatch[2]);
    }
    
    options.push({
      id: optId,
      label: optLabel.replace(/\\"/g, '"').replace(/'/g, "''"),
      signalImpacts,
      displayOrder: optOrder++
    });
  }
  
  questions.push({
    id,
    section,
    prompt: prompt.replace(/'/g, "''"),
    isMultiSelect: isMulti,
    options,
    displayOrder: order++
  });
}

console.log(`Found ${questions.length} questions with ${questions.reduce((sum, q) => sum + q.options.length, 0)} options`);

// Generate SQL
let sql = `-- =====================================================
-- MIGRATION 095: Insert JEE Repeater Possibility Questions
-- Purpose: Insert all ${questions.length} JEE Repeater possibility questions and options
-- Generated: ${new Date().toISOString()}
-- =====================================================

-- Total: ${questions.length} questions, ${questions.reduce((sum, q) => sum + q.options.length, 0)} options

-- =====================================================
-- SECTION 1: INSERT QUESTIONS
-- =====================================================

`;

questions.forEach((q, idx) => {
  sql += `-- Q${q.id}: ${q.section}\n`;
  sql += `INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES\n`;
  sql += `  ('${q.id}', 'jee', 'repeater', '${q.section}', '${q.prompt}', ${q.isMultiSelect}, ${q.displayOrder}, 1, true)\n`;
  sql += `ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET\n`;
  sql += `  section = EXCLUDED.section,\n`;
  sql += `  prompt = EXCLUDED.prompt,\n`;
  sql += `  is_multi_select = EXCLUDED.is_multi_select,\n`;
  sql += `  display_order = EXCLUDED.display_order,\n`;
  sql += `  updated_at = NOW();\n\n`;
});

sql += `-- =====================================================
-- SECTION 2: INSERT OPTIONS
-- =====================================================

`;

questions.forEach((q) => {
  q.options.forEach((opt) => {
    sql += `-- Q${q.id} Option ${opt.id}\n`;
    sql += `INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES\n`;
    sql += `  ('${opt.id}', 'jee', 'repeater', '${q.id}', '${opt.label}', ${opt.displayOrder}, '${JSON.stringify(opt.signalImpacts).replace(/'/g, "''")}'::jsonb)\n`;
    sql += `ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET\n`;
    sql += `  label = EXCLUDED.label,\n`;
    sql += `  display_order = EXCLUDED.display_order,\n`;
    sql += `  signal_impacts = EXCLUDED.signal_impacts;\n\n`;
  });
});

sql += `-- Migration complete\n`;

// Write to file
fs.writeFileSync(outputFile, sql, 'utf-8');
console.log(`✅ Generated migration file: ${outputFile}`);
console.log(`   - ${questions.length} questions`);
console.log(`   - ${questions.reduce((sum, q) => sum + q.options.length, 0)} options`);

