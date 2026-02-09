/**
 * Create exec_sql RPC function (if needed) and run B.Sc Biology Y1 migrations
 * Uses Supabase REST API directly
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

async function executeSQLViaREST(sqlContent, migrationName) {
  console.log(`\n📝 Running ${migrationName}...`);
  
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify({ query: sqlContent }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json().catch(() => ({}));
    console.log(`✅ ${migrationName} complete`);
    return { success: true, result };
  } catch (error) {
    console.error(`❌ ${migrationName} failed:`, error.message);
    return { success: false, error: error.message };
  }
}

async function createExecSQLFunction() {
  console.log('\n📝 Creating exec_sql RPC function (if needed)...');
  
  const execSqlFunctionSQL = `
CREATE OR REPLACE FUNCTION exec_sql(query TEXT)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  result JSON;
BEGIN
  EXECUTE query;
  result := json_build_object('success', TRUE, 'message', 'Query executed successfully', 'timestamp', NOW());
  RETURN result;
EXCEPTION
  WHEN OTHERS THEN
    result := json_build_object('success', FALSE, 'error', SQLERRM, 'timestamp', NOW());
    RETURN result;
END;
$$;

GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION exec_sql(TEXT) TO anon;
  `.trim();

  // Execute via Supabase REST API using a direct SQL execution endpoint
  // Since we can't execute raw SQL directly, we'll use the SQL Editor approach
  // But first try to see if we can use pg_catalog or postgres functions
  
  try {
    // Try executing via REST API - this requires exec_sql to already exist
    // If it doesn't exist, we'll need to create it manually first
    console.log('⚠️  Note: exec_sql function needs to be created in Supabase SQL Editor first.');
    console.log('   Run: database/migrations/000_create_exec_sql_function.sql');
    console.log('   Then run this script again.\n');
    return false;
  } catch (error) {
    console.error('❌ Failed to create exec_sql function:', error.message);
    return false;
  }
}

async function main() {
  console.log('🎓 B.Sc Biology Year 1 - Migration Runner');
  console.log('==========================================\n');
  console.log(`📌 Supabase URL: ${SUPABASE_URL.substring(0, 40)}...`);
  console.log('');

  const migrationsDir = path.join(__dirname, '../database/migrations');
  
  // Step 1: Check if exec_sql exists by trying to use it
  console.log('🔍 Checking if exec_sql RPC function exists...');
  const testQuery = 'SELECT 1;';
  
  try {
    const testResponse = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: testQuery }),
    });

    if (testResponse.status === 404) {
      console.log('⚠️  exec_sql function not found. Please create it first:');
      console.log('   1. Go to Supabase SQL Editor');
      console.log('   2. Run: database/migrations/000_create_exec_sql_function.sql');
      console.log('   3. Then run this script again\n');
      console.log('   OR run migrations manually in Supabase SQL Editor:');
      console.log('   - 097_replace_bsc_biology_y1_identity_questions.sql');
      console.log('   - 098_map_bsc_biology_y1_identity_options_to_signals.sql');
      process.exit(1);
    }
  } catch (error) {
    console.log('⚠️  Could not verify exec_sql function. Will attempt to use it anyway...\n');
  }

  // Step 2: Run Migration 097
  const migration097Path = path.join(migrationsDir, '097_replace_bsc_biology_y1_identity_questions.sql');
  const migration097Content = fs.readFileSync(migration097Path, 'utf8');
  const result097 = await executeSQLViaREST(migration097Content, 'Migration 097: Biology Identity Questions');
  
  if (!result097.success) {
    console.log('\n⚠️  Migration 097 failed. Please run manually in Supabase SQL Editor.');
    console.log(`   File: ${migration097Path}`);
    process.exit(1);
  }

  // Step 3: Run Migration 098
  const migration098Path = path.join(migrationsDir, '098_map_bsc_biology_y1_identity_options_to_signals.sql');
  const migration098Content = fs.readFileSync(migration098Path, 'utf8');
  const result098 = await executeSQLViaREST(migration098Content, 'Migration 098: Signal Mappings');
  
  if (!result098.success) {
    console.log('\n⚠️  Migration 098 failed. Please run manually in Supabase SQL Editor.');
    console.log(`   File: ${migration098Path}`);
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







