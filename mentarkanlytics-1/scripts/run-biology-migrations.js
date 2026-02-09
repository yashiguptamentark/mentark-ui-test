/**
 * Run B.Sc Biology Year 1 Migrations (097 and 098)
 * Executes SQL migrations using Supabase REST API
 */

const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  console.error('   Please set these environment variables before running migrations.');
  process.exit(1);
}

async function runMigration(migrationFile, migrationName) {
  console.log(`\n📝 Running ${migrationName}...`);
  
  try {
    const sqlContent = fs.readFileSync(migrationFile, 'utf8');
    
    // Execute SQL using Supabase REST API (rpc function)
    // Note: This assumes you have an 'exec_sql' RPC function in Supabase
    // If not, you'll need to use the Supabase SQL Editor manually
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: sqlContent }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ ${migrationName} failed:`, errorText);
      
      // Try alternative: Use Supabase JS client with query method
      console.log(`\n⚠️  RPC method failed. Trying alternative approach...`);
      console.log(`\n📋 Please run this migration manually in Supabase SQL Editor:`);
      console.log(`   File: ${migrationFile}`);
      console.log(`   Or use Supabase CLI: supabase db push`);
      return false;
    }

    const result = await response.json();
    console.log(`✅ ${migrationName} complete`);
    return true;
  } catch (error) {
    console.error(`❌ ${migrationName} failed:`, error.message);
    console.log(`\n📋 Please run this migration manually in Supabase SQL Editor:`);
    console.log(`   File: ${migrationFile}`);
    return false;
  }
}

async function main() {
  console.log('🎓 B.Sc Biology Year 1 - Migration Runner');
  console.log('==========================================\n');
  
  const migrationsDir = path.join(__dirname, '../database/migrations');
  
  // Migration 097: Biology Identity Questions
  const migration097 = path.join(migrationsDir, '097_replace_bsc_biology_y1_identity_questions.sql');
  const success097 = await runMigration(
    migration097,
    'Migration 097: Biology Identity Questions'
  );
  
  if (!success097) {
    console.log('\n⚠️  Migration 097 failed. Please run it manually before proceeding.');
    process.exit(1);
  }
  
  // Migration 098: Signal Mappings
  const migration098 = path.join(migrationsDir, '098_map_bsc_biology_y1_identity_options_to_signals.sql');
  const success098 = await runMigration(
    migration098,
    'Migration 098: Signal Mappings'
  );
  
  if (!success098) {
    console.log('\n⚠️  Migration 098 failed. Please run it manually.');
    process.exit(1);
  }
  
  console.log('\n🎉 ALL MIGRATIONS COMPLETE!');
  console.log('\nNext steps:');
  console.log('1. Verify questions were created (Q1-Q8)');
  console.log('2. Verify signal mappings were created');
  console.log('3. Test end-to-end flow in the frontend');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});







