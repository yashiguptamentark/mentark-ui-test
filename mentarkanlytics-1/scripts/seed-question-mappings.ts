/**
 * Database Seeding Script for Question Mappings
 * 
 * This script populates the academic_question_mappings table in Supabase
 * with mappings from questions to subjects and concepts.
 * 
 * Currently uses placeholder mappings, but can be updated with real question IDs
 * as they are added to the system.
 * 
 * Usage:
 *   npx tsx scripts/seed-question-mappings.ts
 */

import { createClient } from '@supabase/supabase-js';
import { getAllQuestionMappingsForBranchSync, QuestionMapping } from '../src/lib/analytics/academicAnalysis/questionMapping';

// Get Supabase credentials from environment
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.error('❌ Missing Supabase credentials');
  console.error('Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

type Branch = 'CSE' | 'ME' | 'ECE' | 'EE';

/**
 * Seed question mappings for a given branch
 */
async function seedQuestionMappings(branch: Branch) {
  console.log(`\n📝 Seeding question mappings for ${branch}...`);
  
  const mappings = getAllQuestionMappingsForBranchSync(branch);
  
  if (mappings.length === 0) {
    console.log(`  ⚠️  No mappings found for ${branch}`);
    return;
  }

  let successCount = 0;
  let errorCount = 0;

  for (const mapping of mappings) {
    try {
      const { error } = await supabase
        .from('academic_question_mappings')
        .upsert({
          question_id: mapping.questionId,
          subject_id: mapping.subjectId,
          concept_id: mapping.conceptId || null,
          weight: mapping.weight,
          difficulty: mapping.difficulty,
        }, {
          onConflict: 'question_id,subject_id,concept_id'
        });

      if (error) {
        console.error(`  ❌ Failed to insert mapping ${mapping.questionId}:`, error.message);
        errorCount++;
      } else {
        successCount++;
      }
    } catch (err) {
      console.error(`  ❌ Error processing mapping ${mapping.questionId}:`, err);
      errorCount++;
    }
  }

  console.log(`  ✅ Inserted ${successCount} mappings, ${errorCount} errors`);
}

/**
 * Main seeding function
 */
async function seedQuestionMappingsDatabase() {
  console.log('🚀 Starting database seeding for question mappings...\n');
  console.log('⚠️  Note: This uses placeholder mappings. Update with real question IDs as needed.\n');

  try {
    const branches: Branch[] = ['CSE', 'ME', 'ECE', 'EE'];
    
    for (const branch of branches) {
      await seedQuestionMappings(branch);
    }

    console.log('\n✅ Question mapping seeding completed!');
    console.log('\n📝 Next Steps:');
    console.log('   1. Review the placeholder mappings in questionMapping.ts');
    console.log('   2. Update with actual question IDs as they are added');
    console.log('   3. Re-run this script to update the database');
  } catch (error) {
    console.error('\n❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run the seeding script
if (require.main === module) {
  seedQuestionMappingsDatabase()
    .then(() => {
      console.log('\n✨ Done!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Fatal error:', error);
      process.exit(1);
    });
}

export { seedQuestionMappingsDatabase };




