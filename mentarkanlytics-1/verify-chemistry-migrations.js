/**
 * Verify B.Sc Chemistry Signal Mappings
 * Checks if all migrations are present and complete
 */

const fs = require('fs');
const path = require('path');

const migrationsDir = path.join(__dirname, 'database', 'migrations');

// Expected Chemistry migrations
const expectedMigrations = {
  signals: [
    '075_add_bsc_chemistry_signals.sql',
    '083_add_bsc_chemistry_identity_signals.sql',
    '085_add_bsc_chemistry_y2_signals.sql',
    '088_add_bsc_chemistry_y3_signals.sql',
  ],
  questions: [
    '076_insert_bsc_chemistry_y1_questions.sql',
    '078_insert_bsc_chemistry_y2_questions.sql',
    '080_insert_bsc_chemistry_y3_questions.sql',
    '081_insert_bsc_chemistry_y1_enhanced_questions.sql',
    '084_insert_bsc_chemistry_y2_enhanced_questions.sql',
    '087_insert_bsc_chemistry_y3_enhanced_questions.sql',
  ],
  mappings: [
    '077_map_bsc_chemistry_y1_options_to_signals.sql',
    '079_map_bsc_chemistry_y2_options_to_signals.sql',
    '082_map_bsc_chemistry_y1_enhanced_options_to_signals.sql',
    '086_map_bsc_chemistry_y2_options_to_signals.sql',
    '089_map_bsc_chemistry_y3_options_to_signals.sql',
  ],
};

function checkMigrations() {
  console.log('🔍 Checking B.Sc Chemistry Migrations...\n');
  
  const allFiles = fs.readdirSync(migrationsDir);
  const chemistryFiles = allFiles.filter(f => f.toLowerCase().includes('chemistry'));
  
  console.log(`📁 Found ${chemistryFiles.length} Chemistry-related migration files\n`);
  
  // Check each category
  const results = {
    signals: { found: [], missing: [] },
    questions: { found: [], missing: [] },
    mappings: { found: [], missing: [] },
  };
  
  // Check signal migrations
  console.log('📊 SIGNAL DEFINITIONS:');
  expectedMigrations.signals.forEach(migration => {
    if (chemistryFiles.includes(migration)) {
      results.signals.found.push(migration);
      console.log(`   ✅ ${migration}`);
    } else {
      results.signals.missing.push(migration);
      console.log(`   ❌ ${migration} - MISSING`);
    }
  });
  
  // Check question migrations
  console.log('\n📝 QUESTION MIGRATIONS:');
  expectedMigrations.questions.forEach(migration => {
    if (chemistryFiles.includes(migration)) {
      results.questions.found.push(migration);
      console.log(`   ✅ ${migration}`);
    } else {
      results.questions.missing.push(migration);
      console.log(`   ❌ ${migration} - MISSING`);
    }
  });
  
  // Check mapping migrations
  console.log('\n🔗 SIGNAL MAPPING MIGRATIONS:');
  expectedMigrations.mappings.forEach(migration => {
    if (chemistryFiles.includes(migration)) {
      results.mappings.found.push(migration);
      console.log(`   ✅ ${migration}`);
    } else {
      results.mappings.missing.push(migration);
      console.log(`   ❌ ${migration} - MISSING`);
    }
  });
  
  // Summary
  console.log('\n📋 SUMMARY:');
  console.log(`   Signals: ${results.signals.found.length}/${expectedMigrations.signals.length} found`);
  console.log(`   Questions: ${results.questions.found.length}/${expectedMigrations.questions.length} found`);
  console.log(`   Mappings: ${results.mappings.found.length}/${expectedMigrations.mappings.length} found`);
  
  const totalFound = results.signals.found.length + results.questions.found.length + results.mappings.found.length;
  const totalExpected = expectedMigrations.signals.length + expectedMigrations.questions.length + expectedMigrations.mappings.length;
  
  console.log(`\n   Total: ${totalFound}/${totalExpected} migrations found`);
  
  if (totalFound === totalExpected) {
    console.log('\n✅ All expected migrations are present!');
    console.log('\n📝 Next Steps:');
    console.log('   1. Verify migrations have been run in database');
    console.log('   2. Check if option_signal_map table has Chemistry mappings');
    console.log('   3. Test analytics endpoints with real user data');
  } else {
    console.log('\n⚠️  Some migrations are missing!');
    console.log('\n📝 Missing Files:');
    [...results.signals.missing, ...results.questions.missing, ...results.mappings.missing].forEach(m => {
      console.log(`   - ${m}`);
    });
  }
  
  // Check for additional Chemistry files
  const additionalFiles = chemistryFiles.filter(f => {
    const allExpected = [
      ...expectedMigrations.signals,
      ...expectedMigrations.questions,
      ...expectedMigrations.mappings,
    ];
    return !allExpected.includes(f);
  });
  
  if (additionalFiles.length > 0) {
    console.log('\n📦 Additional Chemistry Files Found:');
    additionalFiles.forEach(f => {
      console.log(`   ℹ️  ${f}`);
    });
  }
  
  return results;
}

// Run check
if (require.main === module) {
  try {
    checkMigrations();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

module.exports = { checkMigrations };
