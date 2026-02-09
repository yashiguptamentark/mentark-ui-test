/**
 * Run B.Sc Biology Year 1 Migrations (097 and 098) - Direct SQL Execution
 * Uses Supabase admin client to execute migrations
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function executeSQL(sqlContent, migrationName) {
  console.log(`\n📝 Running ${migrationName}...`);
  
  try {
    // Split SQL by semicolons and execute each statement
    // Remove comments and empty lines
    const statements = sqlContent
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--') && !s.startsWith('/*'))
      .filter(s => !s.match(/^\s*--/)); // Filter out comment-only lines
    
    console.log(`   Executing ${statements.length} SQL statements...`);
    
    // Execute using REST API with exec_sql RPC if available, otherwise try direct execution
    let success = false;
    
    // Try exec_sql RPC first (if function exists)
    try {
      const { data, error } = await supabase.rpc('exec_sql', { query: sqlContent });
      
      if (error) {
        throw error;
      }
      
      console.log(`✅ ${migrationName} complete (via exec_sql RPC)`);
      success = true;
    } catch (rpcError) {
      // If exec_sql doesn't exist, try executing via REST API directly
      console.log(`   exec_sql RPC not available, trying REST API...`);
      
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
          throw new Error(errorText);
        }
        
        console.log(`✅ ${migrationName} complete (via REST API)`);
        success = true;
      } catch (restError) {
        console.error(`❌ ${migrationName} failed:`, restError.message);
        console.log(`\n⚠️  exec_sql RPC function may not exist.`);
        console.log(`   Please create it first by running:`);
        console.log(`   database/migrations/000_create_exec_sql_function.sql`);
        console.log(`   in Supabase SQL Editor, or run migrations manually.`);
        return false;
      }
    }
    
    return success;
  } catch (error) {
    console.error(`❌ ${migrationName} failed:`, error.message);
    return false;
  }
}

async function main() {
  console.log('🎓 B.Sc Biology Year 1 - Migration Runner');
  console.log('==========================================\n');
  
  const migrationsDir = path.join(__dirname, '../database/migrations');
  
  // Migration 097: Biology Identity Questions
  const migration097Path = path.join(migrationsDir, '097_replace_bsc_biology_y1_identity_questions.sql');
  const migration097Content = fs.readFileSync(migration097Path, 'utf8');
  const success097 = await executeSQL(migration097Content, 'Migration 097: Biology Identity Questions');
  
  if (!success097) {
    console.log('\n⚠️  Migration 097 failed. Please run it manually in Supabase SQL Editor.');
    process.exit(1);
  }
  
  // Migration 098: Signal Mappings
  const migration098Path = path.join(migrationsDir, '098_map_bsc_biology_y1_identity_options_to_signals.sql');
  const migration098Content = fs.readFileSync(migration098Path, 'utf8');
  const success098 = await executeSQL(migration098Content, 'Migration 098: Signal Mappings');
  
  if (!success098) {
    console.log('\n⚠️  Migration 098 failed. Please run it manually in Supabase SQL Editor.');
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







