/**
 * Create Test User for B.Sc Chemistry
 * Inserts test responses to enable E2E testing
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  console.error('   Required: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const TEST_USER_ID = '11111111-1111-1111-1111-111111111111'; // Test user ID

async function createTestUser() {
  console.log('🚀 Creating test user for B.Sc Chemistry...');
  console.log(`   User ID: ${TEST_USER_ID}`);
  console.log('');

  try {
    // Step 1: Get B.Sc Chemistry questions
    console.log('📋 Step 1: Fetching B.Sc Chemistry questions...');
    let { data: questions, error: qError } = await supabase
      .from('questions')
      .select('question_id, branch, year, domain, category, text')
      .eq('branch', 'CHEMISTRY')
      .limit(50); // Get first 50 questions

    if (qError) {
      console.error('❌ Error fetching questions:', qError);
      return;
    }

    if (!questions || questions.length === 0) {
      console.error('❌ No B.Sc Chemistry questions found');
      console.log('   Trying alternative: Check if questions exist for chemistry...');
      
      // Try to find any chemistry-related questions
      const { data: allQuestions } = await supabase
        .from('questions')
        .select('question_id, branch, year, domain, category, text')
        .or('branch.eq.CHEMISTRY,branch.eq.bsc_chemistry,branch.ilike.%chemistry%')
        .limit(50);
      
      if (!allQuestions || allQuestions.length === 0) {
        console.error('❌ No chemistry questions found at all');
        console.log('   You may need to run migrations to create B.Sc Chemistry questions');
        console.log('   Checking what questions exist...');
        
        // Check what branches exist
        const { data: branches } = await supabase
          .from('questions')
          .select('branch')
          .limit(100);
        
        if (branches) {
          const uniqueBranches = [...new Set(branches.map(b => b.branch))];
          console.log(`   Available branches: ${uniqueBranches.join(', ')}`);
        }
        
        return;
      }
      
      console.log(`   Found ${allQuestions.length} chemistry questions`);
      questions = allQuestions;
    }

    console.log(`   ✅ Found ${questions.length} questions`);

    // Step 2: Get options for these questions
    console.log('\n📋 Step 2: Fetching question options...');
    const questionIds = questions.map(q => q.question_id);
    
    const { data: options, error: oError } = await supabase
      .from('question_options')
      .select('option_id, question_id, label, text, display_order')
      .in('question_id', questionIds)
      .order('question_id')
      .order('display_order');

    if (oError) {
      console.error('❌ Error fetching options:', oError);
      return;
    }

    if (!options || options.length === 0) {
      console.error('❌ No options found for questions');
      return;
    }

    console.log(`   ✅ Found ${options.length} options`);

    // Step 3: Create user responses (select first option for each question)
    console.log('\n📋 Step 3: Creating user responses...');
    
    const responses = [];
    const questionOptionsMap = new Map();
    
    // Group options by question
    for (const option of options) {
      if (!questionOptionsMap.has(option.question_id)) {
        questionOptionsMap.set(option.question_id, []);
      }
      questionOptionsMap.get(option.question_id).push(option);
    }

    // Create responses - select first option for each question
    for (const question of questions) {
      const questionOptions = questionOptionsMap.get(question.question_id);
      if (questionOptions && questionOptions.length > 0) {
        // Select a middle option (not always first, for variety)
        const selectedOption = questionOptions[Math.floor(questionOptions.length / 2)];
        responses.push({
          user_id: TEST_USER_ID,
          question_id: question.question_id,
          option_id: selectedOption.option_id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
    }

    console.log(`   ✅ Prepared ${responses.length} responses`);

    // Step 4: Delete existing responses for this user (if any)
    console.log('\n📋 Step 4: Cleaning up existing test data...');
    const { error: deleteError } = await supabase
      .from('user_responses')
      .delete()
      .eq('user_id', TEST_USER_ID);

    if (deleteError) {
      console.warn('   ⚠️  Warning deleting old responses:', deleteError.message);
    } else {
      console.log('   ✅ Cleaned up old responses');
    }

    // Step 5: Insert new responses
    console.log('\n📋 Step 5: Inserting test responses...');
    
    // Insert in batches of 50
    const batchSize = 50;
    let inserted = 0;
    
    for (let i = 0; i < responses.length; i += batchSize) {
      const batch = responses.slice(i, i + batchSize);
      const { error: insertError } = await supabase
        .from('user_responses')
        .insert(batch);

      if (insertError) {
        console.error(`   ❌ Error inserting batch ${Math.floor(i / batchSize) + 1}:`, insertError.message);
        // Continue with next batch
      } else {
        inserted += batch.length;
        console.log(`   ✅ Inserted batch ${Math.floor(i / batchSize) + 1}: ${inserted}/${responses.length} responses`);
      }
    }

    console.log(`\n✅ Successfully created test user!`);
    console.log(`   User ID: ${TEST_USER_ID}`);
    console.log(`   Responses: ${inserted}/${responses.length}`);
    console.log(`\n🧪 You can now test with this user ID:`);
    console.log(`   ${TEST_USER_ID}`);
    console.log(`\n📝 Test command:`);
    console.log(`   node test-bsc-chemistry-e2e.js`);
    console.log(`\n   (Update TEST_USER_ID in test-bsc-chemistry-e2e.js to use this user)`);

    return TEST_USER_ID;

  } catch (error) {
    console.error('❌ Error creating test user:', error);
    throw error;
  }
}

// Run if called directly
if (require.main === module) {
  createTestUser()
    .then((userId) => {
      if (userId) {
        console.log('\n✨ Done!');
        process.exit(0);
      } else {
        process.exit(1);
      }
    })
    .catch((error) => {
      console.error('\n❌ Failed:', error);
      process.exit(1);
    });
}

module.exports = { createTestUser, TEST_USER_ID };
