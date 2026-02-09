/**
 * Script to migrate possibility layer questions from TypeScript files to Supabase
 * 
 * Run: node scripts/migrate-possibility-questions.js
 * 
 * Requires: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
 */

const fs = require('fs');
const path = require('path');

// Read environment variables
const envPath = path.join(__dirname, '..', '.env.local');
let envContent = '';
try {
  envContent = fs.readFileSync(envPath, 'utf-8');
} catch (e) {
  console.error('Could not read .env.local file');
  process.exit(1);
}

const envVars = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^([^#=]+)=(.*)$/);
  if (match) {
    envVars[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, '');
  }
});

const SUPABASE_URL = envVars.SUPABASE_URL || envVars.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = envVars.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

// Import question data (we'll need to parse the TypeScript files)
// For now, let's create a helper that can extract questions
async function migratePossibilityQuestions() {
  console.log('Starting possibility questions migration...\n');

  // Read TypeScript files and parse questions
  const basePath = path.join(__dirname, '..', 'src', 'lib', 'possibility');
  
  // NEET questions
  const neetFirstTimePath = path.join(basePath, 'neet', 'questions.ts');
  const neetRepeaterPath = path.join(basePath, 'neet', 'questions-repeater.ts');
  
  // JEE questions
  const jeeFirstTimePath = path.join(basePath, 'jee', 'questions.ts');
  const jeeRepeaterPath = path.join(basePath, 'jee', 'questions-repeater.ts');

  const questionSets = [
    { exam: 'neet', attempt: 'first_time', path: neetFirstTimePath },
    { exam: 'neet', attempt: 'repeater', path: neetRepeaterPath },
    { exam: 'jee', attempt: 'first_time', path: jeeFirstTimePath },
    { exam: 'jee', attempt: 'repeater', path: jeeRepeaterPath },
  ];

  for (const set of questionSets) {
    try {
      const content = fs.readFileSync(set.path, 'utf-8');
      const questions = parseQuestionsFromTS(content);
      
      console.log(`\n📝 Found ${questions.length} questions for ${set.exam.toUpperCase()} ${set.attempt}`);
      await insertQuestions(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, set.exam, set.attempt, questions);
      console.log(`✅ Successfully migrated ${questions.length} questions for ${set.exam.toUpperCase()} ${set.attempt}`);
    } catch (error) {
      console.error(`❌ Error migrating ${set.exam} ${set.attempt}:`, error.message);
    }
  }

  console.log('\n✅ Migration complete!');
}

// Parse questions from TypeScript file content
function parseQuestionsFromTS(content) {
  const questions = [];
  
  // Extract the questions array content
  // This is a simplified parser - in production you might want to use a proper TS parser
  const arrayMatch = content.match(/export const \w+PossibilityQuestions[^=]*=\s*\[([\s\S]*)\];/);
  if (!arrayMatch) {
    throw new Error('Could not find questions array in file');
  }
  
  const arrayContent = arrayMatch[1];
  
  // Split by question objects (rough parsing)
  // Match: { id: "...", section: "...", prompt: "...", options: [...] }
  const questionRegex = /\{\s*id:\s*"([^"]+)",\s*section:\s*"([^"]+)",\s*prompt:\s*"([^"]+)",\s*options:\s*\[([\s\S]*?)\]\s*\}/g;
  
  let match;
  let order = 0;
  
  while ((match = questionRegex.exec(arrayContent)) !== null) {
    const [, id, section, prompt, optionsContent] = match;
    
    // Parse multi-select flag
    const isMultiSelect = /isMultiSelect:\s*true/.test(match[0]);
    
    // Parse options
    const options = parseOptions(optionsContent);
    
    questions.push({
      id,
      section,
      prompt,
      isMultiSelect,
      options,
      displayOrder: order++
    });
  }
  
  return questions;
}

// Parse options from string
function parseOptions(optionsContent) {
  const options = [];
  const optionRegex = /\{\s*id:\s*"([^"]+)",\s*label:\s*"([^"]+)",\s*signalImpacts:\s*\{([^}]+)\}\s*\}/g;
  
  let match;
  let order = 0;
  
  while ((match = optionRegex.exec(optionsContent)) !== null) {
    const [, id, label, impactsContent] = match;
    
    // Parse signal impacts
    const signalImpacts = {};
    const impactRegex /(\w+):\s*(-?\d+)/g;
    let impactMatch;
    while ((impactMatch = impactRegex.exec(impactsContent)) !== null) {
      signalImpacts[impactMatch[1]] = parseInt(impactMatch[2], 10);
    }
    
    options.push({
      id,
      label,
      signalImpacts,
      displayOrder: order++
    });
  }
  
  return options;
}

// Insert questions into Supabase
async function insertQuestions(supabaseUrl, serviceKey, examType, attemptType, questions) {
  const questionsData = questions.map(q => ({
    question_id: q.id,
    exam_type: examType,
    attempt_type: attemptType,
    section: q.section,
    prompt: q.prompt,
    is_multi_select: q.isMultiSelect || false,
    display_order: q.displayOrder,
    version: 1,
    is_active: true
  }));

  // Insert questions
  const questionsResponse = await fetch(`${supabaseUrl}/rest/v1/possibility_questions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': serviceKey,
      'Authorization': `Bearer ${serviceKey}`,
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(questionsData)
  });

  if (!questionsResponse.ok) {
    const error = await questionsResponse.text();
    throw new Error(`Failed to insert questions: ${error}`);
  }

  // Insert options for each question
  const allOptions = [];
  for (const q of questions) {
    for (const opt of q.options) {
      allOptions.push({
        option_id: opt.id,
        exam_type: examType,
        attempt_type: attemptType,
        question_id: q.id,
        label: opt.label,
        display_order: opt.displayOrder,
        signal_impacts: opt.signalImpacts
      });
    }
  }

  // Insert options in batches (Supabase might have limits)
  const batchSize = 100;
  for (let i = 0; i < allOptions.length; i += batchSize) {
    const batch = allOptions.slice(i, i + batchSize);
    const optionsResponse = await fetch(`${supabaseUrl}/rest/v1/possibility_question_options`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': serviceKey,
        'Authorization': `Bearer ${serviceKey}`,
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(batch)
    });

    if (!optionsResponse.ok) {
      const error = await optionsResponse.text();
      throw new Error(`Failed to insert options batch ${i / batchSize + 1}: ${error}`);
    }
  }

  return { questions: questionsData.length, options: allOptions.length };
}

// Run migration
migratePossibilityQuestions().catch(error => {
  console.error('Migration failed:', error);
  process.exit(1);
});




