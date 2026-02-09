/**
 * Database Seeding Script for Subjects and Concepts
 * 
 * This script populates the subjects and concepts tables in Supabase
 * with data from the branchSubjects.ts definitions.
 * 
 * Usage:
 *   npx tsx scripts/seed-subjects-concepts.ts
 * 
 * Or with environment variables:
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npx tsx scripts/seed-subjects-concepts.ts
 */

import { createClient } from '@supabase/supabase-js';
import { CSE_SUBJECTS, ME_SUBJECTS, ECE_SUBJECTS, EE_SUBJECTS, Subject, Concept } from '../src/lib/analytics/academicAnalysis/branchSubjects';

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

/**
 * Seed subjects and concepts for a given branch
 */
async function seedBranchSubjects(subjects: Subject[], branch: string) {
  console.log(`\n📚 Seeding ${branch} subjects...`);
  
  for (const subject of subjects) {
    try {
      // Insert subject
      const { data: subjectData, error: subjectError } = await supabase
        .from('subjects')
        .upsert({
          subject_id: subject.subjectId,
          subject_name: subject.subjectName,
          branch: subject.branch,
          year: subject.year,
          description: subject.description || null,
          difficulty_level: subject.difficultyLevel,
        }, {
          onConflict: 'subject_id'
        })
        .select()
        .single();

      if (subjectError) {
        console.error(`  ❌ Failed to insert subject ${subject.subjectId}:`, subjectError.message);
        continue;
      }

      console.log(`  ✅ Subject: ${subject.subjectName} (${subject.subjectId})`);

      // Insert concepts for this subject
      for (const concept of subject.concepts) {
        try {
          const { error: conceptError } = await supabase
            .from('concepts')
            .upsert({
              concept_id: concept.conceptId,
              concept_name: concept.conceptName,
              subject_id: subject.subjectId,
              description: concept.description || null,
              difficulty_level: concept.difficultyLevel,
            }, {
              onConflict: 'concept_id'
            });

          if (conceptError) {
            console.error(`    ❌ Failed to insert concept ${concept.conceptId}:`, conceptError.message);
          } else {
            console.log(`    ✅ Concept: ${concept.conceptName}`);
          }

          // Insert prerequisites if they exist
          if (concept.prerequisites && concept.prerequisites.length > 0) {
            for (const prereqId of concept.prerequisites) {
              try {
                const { error: prereqError } = await supabase
                  .from('concept_prerequisites')
                  .upsert({
                    concept_id: concept.conceptId,
                    prerequisite_concept_id: prereqId,
                  }, {
                    onConflict: 'concept_id,prerequisite_concept_id'
                  });

                if (prereqError) {
                  console.warn(`      ⚠️  Failed to insert prerequisite ${prereqId}:`, prereqError.message);
                }
              } catch (err) {
                console.warn(`      ⚠️  Error inserting prerequisite ${prereqId}:`, err);
              }
            }
          }
        } catch (err) {
          console.error(`    ❌ Error processing concept ${concept.conceptId}:`, err);
        }
      }
    } catch (err) {
      console.error(`  ❌ Error processing subject ${subject.subjectId}:`, err);
    }
  }
}

/**
 * Main seeding function
 */
async function seedDatabase() {
  console.log('🚀 Starting database seeding for subjects and concepts...\n');

  try {
    // Seed all branches
    await seedBranchSubjects(CSE_SUBJECTS, 'CSE');
    await seedBranchSubjects(ME_SUBJECTS, 'ME');
    await seedBranchSubjects(ECE_SUBJECTS, 'ECE');
    await seedBranchSubjects(EE_SUBJECTS, 'EE');

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - CSE: ${CSE_SUBJECTS.length} subjects`);
    console.log(`   - ME: ${ME_SUBJECTS.length} subjects`);
    console.log(`   - ECE: ${ECE_SUBJECTS.length} subjects`);
    console.log(`   - EE: ${EE_SUBJECTS.length} subjects`);
    
    const totalSubjects = CSE_SUBJECTS.length + ME_SUBJECTS.length + ECE_SUBJECTS.length + EE_SUBJECTS.length;
    const totalConcepts = [
      ...CSE_SUBJECTS,
      ...ME_SUBJECTS,
      ...ECE_SUBJECTS,
      ...EE_SUBJECTS
    ].reduce((sum, subj) => sum + subj.concepts.length, 0);
    
    console.log(`   - Total: ${totalSubjects} subjects, ${totalConcepts} concepts`);
  } catch (error) {
    console.error('\n❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run the seeding script
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('\n✨ Done!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Fatal error:', error);
      process.exit(1);
    });
}

export { seedDatabase };




