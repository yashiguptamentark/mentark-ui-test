/**
 * Verify B.Sc Chemistry Signal Mappings in Database
 * Checks if migrations have been run and mappings exist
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

async function verifyChemistryMappings() {
  console.log('🔍 Verifying B.Sc Chemistry Signal Mappings in Database...\n');
  
  try {
    // Step 1: Check if signal definitions exist
    console.log('📊 Step 1: Checking Signal Definitions...');
    const { data: signals, error: signalsError } = await supabase
      .from('signal_definitions')
      .select('signal_name, domain')
      .or('signal_name.ilike.%chemistry%,signal_name.ilike.%chemical%')
      .limit(50);
    
    if (signalsError) {
      console.error('❌ Error fetching signals:', signalsError);
      return;
    }
    
    console.log(`   ✅ Found ${signals?.length || 0} chemistry-related signals`);
    if (signals && signals.length > 0) {
      console.log(`   Sample signals: ${signals.slice(0, 5).map(s => s.signal_name).join(', ')}...`);
    }
    
    // Step 2: Check if Chemistry questions exist
    console.log('\n📝 Step 2: Checking Chemistry Questions...');
    const { data: questions, error: questionsError } = await supabase
      .from('questions')
      .select('question_id, branch, year')
      .eq('branch', 'CHEMISTRY')
      .limit(50);
    
    if (questionsError) {
      console.error('❌ Error fetching questions:', questionsError);
      return;
    }
    
    console.log(`   ✅ Found ${questions?.length || 0} Chemistry questions`);
    if (questions && questions.length > 0) {
      const byYear = questions.reduce((acc, q) => {
        acc[q.year] = (acc[q.year] || 0) + 1;
        return acc;
      }, {});
      console.log(`   By Year: ${JSON.stringify(byYear)}`);
    }
    
    // Step 3: Check if Chemistry question options exist
    console.log('\n🔘 Step 3: Checking Chemistry Question Options...');
    const questionIds = questions?.map(q => q.question_id) || [];
    
    if (questionIds.length === 0) {
      console.log('   ⚠️  No Chemistry questions found, skipping option check');
    } else {
      const { data: options, error: optionsError } = await supabase
        .from('question_options')
        .select('option_id, question_id')
        .in('question_id', questionIds.slice(0, 10)) // Check first 10 questions
        .limit(50);
      
      if (optionsError) {
        console.error('❌ Error fetching options:', optionsError);
      } else {
        console.log(`   ✅ Found ${options?.length || 0} options (sample from first 10 questions)`);
      }
    }
    
    // Step 4: Check if signal mappings exist
    console.log('\n🔗 Step 4: Checking Signal Mappings...');
    
    // Check for Year 1 mappings
    const { data: y1Mappings, error: y1Error } = await supabase
      .from('option_signal_map')
      .select('option_id, signal_id')
      .like('option_id', 'BSC_CHEM_Y1_%')
      .limit(10);
    
    if (y1Error) {
      console.error('   ❌ Error fetching Y1 mappings:', y1Error);
    } else {
      console.log(`   ✅ Year 1: ${y1Mappings?.length || 0} mappings found (sample)`);
    }
    
    // Check for Year 2 mappings
    const { data: y2Mappings, error: y2Error } = await supabase
      .from('option_signal_map')
      .select('option_id, signal_id')
      .like('option_id', 'BSC_CHEM_Y2_%')
      .limit(10);
    
    if (y2Error) {
      console.error('   ❌ Error fetching Y2 mappings:', y2Error);
    } else {
      console.log(`   ✅ Year 2: ${y2Mappings?.length || 0} mappings found (sample)`);
    }
    
    // Check for Year 3 mappings
    const { data: y3Mappings, error: y3Error } = await supabase
      .from('option_signal_map')
      .select('option_id, signal_id')
      .like('option_id', 'BSC_CHEM_Y3_%')
      .limit(10);
    
    if (y3Error) {
      console.error('   ❌ Error fetching Y3 mappings:', y3Error);
    } else {
      console.log(`   ✅ Year 3: ${y3Mappings?.length || 0} mappings found (sample)`);
    }
    
    // Step 5: Get total count of Chemistry mappings
    console.log('\n📊 Step 5: Total Chemistry Mappings Count...');
    const { count: totalCount, error: countError } = await supabase
      .from('option_signal_map')
      .select('*', { count: 'exact', head: true })
      .or('option_id.ilike.BSC_CHEM_Y1_%,option_id.ilike.BSC_CHEM_Y2_%,option_id.ilike.BSC_CHEM_Y3_%');
    
    if (countError) {
      console.error('   ❌ Error counting mappings:', countError);
    } else {
      console.log(`   ✅ Total Chemistry mappings: ${totalCount || 0}`);
    }
    
    // Summary
    console.log('\n📋 VERIFICATION SUMMARY:');
    console.log('='.repeat(60));
    
    const hasSignals = signals && signals.length > 0;
    const hasQuestions = questions && questions.length > 0;
    const hasY1Mappings = y1Mappings && y1Mappings.length > 0;
    const hasY2Mappings = y2Mappings && y2Mappings.length > 0;
    const hasY3Mappings = y3Mappings && y3Mappings.length > 0;
    const hasTotalMappings = totalCount && totalCount > 0;
    
    console.log(`   Signals: ${hasSignals ? '✅' : '❌'} ${signals?.length || 0} found`);
    console.log(`   Questions: ${hasQuestions ? '✅' : '❌'} ${questions?.length || 0} found`);
    console.log(`   Year 1 Mappings: ${hasY1Mappings ? '✅' : '❌'} ${y1Mappings?.length || 0} found`);
    console.log(`   Year 2 Mappings: ${hasY2Mappings ? '✅' : '❌'} ${y2Mappings?.length || 0} found`);
    console.log(`   Year 3 Mappings: ${hasY3Mappings ? '✅' : '❌'} ${y3Mappings?.length || 0} found`);
    console.log(`   Total Mappings: ${hasTotalMappings ? '✅' : '❌'} ${totalCount || 0} found`);
    
    if (hasSignals && hasQuestions && hasTotalMappings) {
      console.log('\n✅ All Chemistry signal mappings are present in database!');
      console.log('\n📝 Next Steps:');
      console.log('   1. Test analytics endpoints with real user data');
      console.log('   2. Verify signal computation works correctly');
      console.log('   3. Test career path generation');
    } else {
      console.log('\n⚠️  Some Chemistry data is missing!');
      console.log('\n📝 Action Required:');
      if (!hasSignals) {
        console.log('   - Run signal definition migrations (075, 083, 085, 088)');
      }
      if (!hasQuestions) {
        console.log('   - Run question migrations (076, 078, 080, 081, 084, 087)');
      }
      if (!hasTotalMappings) {
        console.log('   - Run signal mapping migrations (077, 079, 082, 086, 089)');
      }
    }
    
    return {
      signals: signals?.length || 0,
      questions: questions?.length || 0,
      y1Mappings: y1Mappings?.length || 0,
      y2Mappings: y2Mappings?.length || 0,
      y3Mappings: y3Mappings?.length || 0,
      totalMappings: totalCount || 0,
    };
    
  } catch (error) {
    console.error('❌ Error verifying mappings:', error);
    throw error;
  }
}

// Run verification
if (require.main === module) {
  verifyChemistryMappings()
    .then((results) => {
      if (results) {
        console.log('\n✨ Verification Complete!');
        process.exit(0);
      } else {
        process.exit(1);
      }
    })
    .catch((error) => {
      console.error('\n❌ Verification Failed:', error);
      process.exit(1);
    });
}

module.exports = { verifyChemistryMappings };
