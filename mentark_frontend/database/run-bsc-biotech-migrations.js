#!/usr/bin/env node
/**
 * B.Sc. Biotechnology Migration Runner
 * Runs all B.Sc. Biotechnology migrations via Supabase client
 */

const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../../.env.local') });

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  console.error('   Please set these in .env.local file');
  process.exit(1);
}

const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function runMigration(filePath, migrationName) {
  console.log(`📝 Running ${migrationName}...`);
  
  try {
    const sql = fs.readFileSync(filePath, 'utf8');
    
    // Split SQL into individual statements
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));
    
    // Execute via Supabase RPC (if available) or direct query
    // Note: Supabase doesn't have a direct SQL execution endpoint
    // So we'll need to use psql or Supabase SQL Editor
    
    console.log(`⚠️  Cannot execute SQL directly via Supabase client.`);
    console.log(`   Please run this migration manually in Supabase SQL Editor:`);
    console.log(`   File: ${filePath}`);
    console.log(`   Or use: psql "$SUPABASE_URL" -f ${filePath}`);
    
    return true;
  } catch (error) {
    console.error(`❌ ${migrationName} failed:`, error.message);
    return false;
  }
}

async function main() {
  console.log('');
  console.log('🧬 B.Sc. BIOTECHNOLOGY MIGRATION RUNNER');
  console.log('========================================');
  console.log('');
  
  const migrationsPath = path.join(__dirname, 'migrations');
  
  const migrations = [
    { file: '065_add_bsc_biotechnology_signals.sql', name: 'Migration 065: Signals' },
    { file: '066_insert_bsc_biotech_y1_questions.sql', name: 'Migration 066: Year 1 Questions' },
    { file: '067_insert_bsc_biotech_y2_questions.sql', name: 'Migration 067: Year 2 Questions' },
    { file: '068_insert_bsc_biotech_y3_questions.sql', name: 'Migration 068: Year 3 Questions' },
    { file: '069_map_bsc_biotech_all_options_to_signals.sql', name: 'Migration 069: Signal Mappings' },
  ];
  
  console.log('⚠️  Note: Supabase client cannot execute raw SQL directly.');
  console.log('   Please run migrations using one of these methods:');
  console.log('');
  console.log('   Method 1: Supabase SQL Editor (Recommended)');
  console.log('   1. Go to https://app.supabase.com → Your Project → SQL Editor');
  console.log('   2. Copy and paste each migration file content');
  console.log('   3. Click RUN');
  console.log('');
  console.log('   Method 2: PowerShell Script');
  console.log('   .\\run-bsc-biotech-migrations.ps1');
  console.log('');
  console.log('   Method 3: psql command line');
  console.log('   psql "$SUPABASE_URL" -f migrations/065_add_bsc_biotechnology_signals.sql');
  console.log('');
  
  // List migration files
  console.log('📋 Migration files to run (in order):');
  migrations.forEach((m, i) => {
    const filePath = path.join(migrationsPath, m.file);
    const exists = fs.existsSync(filePath);
    console.log(`   ${i + 1}. ${m.file} ${exists ? '✅' : '❌'}`);
  });
  console.log('');
}

main().catch(console.error);

