/**
 * Sync Possibility Questions from TypeScript to Supabase
 * 
 * This script:
 * 1. Reads questions from TypeScript files
 * 2. Syncs them to the database (upsert - update if exists, insert if new)
 * 3. Maintains both code and DB in sync
 * 
 * Run: node scripts/sync-possibility-questions.js
 * 
 * Requires: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
 */

const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Read environment variables
const envPath = path.join(__dirname, '..', '.env.local');
let envContent = '';
try {
  envContent = fs.readFileSync(envPath, 'utf-8');
} catch (e) {
  console.error('❌ Could not read .env.local file');
  process.exit(1);
}

const envVars = {};
envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const match = trimmed.match(/^([^=]+)=(.*)$/);
    if (match) {
      envVars[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, '');
    }
  }
});

const SUPABASE_URL = envVars.SUPABASE_URL || envVars.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = envVars.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// Parse TypeScript question file
function parseQuestionsFile(filePath, examType, attemptType, exportName) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const questions = [];
    
    // Extract the array export - support both patterns
    let arrayMatch;
    if (exportName) {
      // Specific export name
      arrayMatch = content.match(new RegExp(`export const ${exportName}\\s*=\\s*\\[([\\s\\S]*)\\];`));
    } else {
      // Generic pattern
      arrayMatch = content.match(/export const \w+PossibilityQuestions\w*\s*=\s*\[([\s\S]*)\];/);
    }
    
    if (!arrayMatch) {
      throw new Error('Could not find questions array export');
    }
    
    const arrayContent = arrayMatch[1];
    
    // Parse each question object
    // Match pattern: { id: "...", section: "...", prompt: "...", options: [...] }
    const questionRegex = /\{\s*id:\s*"([^"]+)",\s*section:\s*"([^"]+)",\s*prompt:\s*"([^"]+)",\s*(?:isMultiSelect:\s*(true|false),)?\s*options:\s*\[([\s\S]*?)\]\s*\}/g;
    
    let match;
    let order = 0;
    let currentSection = '';
    
    while ((match = questionRegex.exec(arrayContent)) !== null) {
      const [, id, section, prompt, isMultiSelect, optionsContent] = match;
      const isMulti = isMultiSelect === 'true';
      
      // Parse options
      const options = parseOptions(optionsContent);
      
      // Track section order
      if (section !== currentSection) {
        order = 0;
        currentSection = section;
      }
      
      questions.push({
        id,
        section,
        prompt,
        isMultiSelect: isMulti,
        options,
        displayOrder: order++
      });
    }
    
    return questions;
  } catch (error) {
    console.error(`❌ Error parsing ${filePath}:`, error.message);
    throw error;
  }
}

// Parse options from string
function parseOptions(optionsContent) {
  const options = [];
  // Match pattern: { id: "A", label: "...", signalImpacts: {...} }
  const optionRegex = /\{\s*id:\s*"([^"]+)",\s*label:\s*"([^"]+)",\s*signalImpacts:\s*\{([^}]+)\}\s*\}/g;
  
  let match;
  let order = 0;
  
  while ((match = optionRegex.exec(optionsContent)) !== null) {
    const [, id, label, impactsContent] = match;
    
    // Parse signal impacts: { signal_name: value, ... }
    const signalImpacts = {};
    const impactRegex = /(\w+):\s*(-?\d+)/g;
    let impactMatch;
    
    while ((impactMatch = impactRegex.exec(impactsContent)) !== null) {
      signalImpacts[impactMatch[1]] = parseInt(impactMatch[2], 10);
    }
    
    options.push({
      id,
      label: label.replace(/\\"/g, '"'), // Unescape quotes
      signalImpacts,
      displayOrder: order++
    });
  }
  
  return options;
}

// Sync questions to database
async function syncQuestions(examType, attemptType, questions) {
  console.log(`\n📝 Syncing ${questions.length} questions for ${examType.toUpperCase()} ${attemptType}...`);
  
  // Prepare question data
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

  // Upsert questions (update if exists, insert if new)
  const { data: upsertedQuestions, error: questionsError } = await supabase
    .from('possibility_questions')
    .upsert(questionsData, {
      onConflict: 'exam_type,attempt_type,question_id',
      ignoreDuplicates: false
    })
    .select();

  if (questionsError) {
    throw new Error(`Failed to upsert questions: ${questionsError.message}`);
  }

  console.log(`  ✅ Upserted ${upsertedQuestions?.length || questionsData.length} questions`);

  // Prepare options data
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

  // Upsert options in batches (PostgreSQL has limits on batch size)
  const batchSize = 100;
  let totalUpserted = 0;

  for (let i = 0; i < allOptions.length; i += batchSize) {
    const batch = allOptions.slice(i, i + batchSize);
    
    const { data: upsertedOptions, error: optionsError } = await supabase
      .from('possibility_question_options')
      .upsert(batch, {
        onConflict: 'exam_type,attempt_type,question_id,option_id',
        ignoreDuplicates: false
      })
      .select();

    if (optionsError) {
      throw new Error(`Failed to upsert options batch ${Math.floor(i / batchSize) + 1}: ${optionsError.message}`);
    }

    totalUpserted += upsertedOptions?.length || batch.length;
  }

  console.log(`  ✅ Upserted ${totalUpserted} options`);

  return {
    questions: questionsData.length,
    options: allOptions.length
  };
}

// Main sync function
async function syncAllQuestions() {
  console.log('🚀 Starting Possibility Questions Sync...\n');

  const basePath = path.join(__dirname, '..', 'src', 'lib', 'possibility');
  
  const questionSets = [
    {
      exam: 'neet',
      attempt: 'first_time',
      path: path.join(basePath, 'neet', 'questions.ts')
    },
    {
      exam: 'neet',
      attempt: 'repeater',
      path: path.join(basePath, 'neet', 'questions-repeater.ts')
    },
    {
      exam: 'neet',
      attempt: '12th',
      path: path.join(basePath, 'neet', 'questions-12th.ts'),
      exportName: 'neetPossibilityQuestions12th'
    },
    {
      exam: 'jee',
      attempt: 'repeater',
      path: path.join(basePath, 'jee', 'questions-repeater.ts'),
      exportName: 'jeePossibilityQuestionsRepeater'
    },
    {
      exam: 'jee',
      attempt: '12th',
      path: path.join(basePath, 'jee', 'questions-12th.ts'),
      exportName: 'jeePossibilityQuestions12th'
    },
  ];

  const results = {
    totalQuestions: 0,
    totalOptions: 0,
    errors: []
  };

  for (const set of questionSets) {
    try {
      // Check if file exists
      if (!fs.existsSync(set.path)) {
        console.log(`⚠️  File not found: ${set.path}`);
        results.errors.push(`File not found: ${set.path}`);
        continue;
      }

      // Parse questions
      const questions = parseQuestionsFile(set.path, set.exam, set.attempt, set.exportName);
      
      if (questions.length === 0) {
        console.log(`⚠️  No questions found in ${set.path}`);
        results.errors.push(`No questions found in ${set.path}`);
        continue;
      }

      // Sync to database
      const result = await syncQuestions(set.exam, set.attempt, questions);
      
      results.totalQuestions += result.questions;
      results.totalOptions += result.options;

      console.log(`✅ Successfully synced ${set.exam.toUpperCase()} ${set.attempt}`);
    } catch (error) {
      console.error(`❌ Error syncing ${set.exam} ${set.attempt}:`, error.message);
      results.errors.push(`${set.exam} ${set.attempt}: ${error.message}`);
    }
  }

  // Summary
  console.log('\n' + '='.repeat(50));
  console.log('📊 SYNC SUMMARY');
  console.log('='.repeat(50));
  console.log(`Total Questions Synced: ${results.totalQuestions}`);
  console.log(`Total Options Synced: ${results.totalOptions}`);
  
  if (results.errors.length > 0) {
    console.log(`\n⚠️  Errors encountered: ${results.errors.length}`);
    results.errors.forEach(err => console.log(`  - ${err}`));
  } else {
    console.log('\n✅ All questions synced successfully!');
  }

  return results;
}

// Run sync
if (require.main === module) {
  syncAllQuestions()
    .then(() => {
      console.log('\n✨ Sync complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ Sync failed:', error);
      process.exit(1);
    });
}

module.exports = { syncAllQuestions, parseQuestionsFile };




