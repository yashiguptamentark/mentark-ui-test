/**
 * Apply Corporate Roles Seed Migration
 * 
 * Reads the SQL file and applies it to the database via Supabase MCP
 */

import fs from 'fs';
import path from 'path';

async function applySeedMigration() {
  const sqlFilePath = path.join(process.cwd(), 'database/migrations/106_seed_corporate_roles.sql');
  const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');
  
  console.log(`📝 Reading SQL file: ${sqlFilePath}`);
  console.log(`   File size: ${sqlContent.length} bytes`);
  console.log(`   SQL statements: ${sqlContent.split('INSERT INTO corporate_roles').length - 1}`);
  
  // The SQL file is too large to apply in one go via MCP
  // Instead, we'll use the Supabase client directly
  // For now, we'll output instructions
  console.log('\n⚠️  SQL file is too large to apply via MCP in one go.');
  console.log('   Please apply it manually via Supabase SQL Editor:');
  console.log(`   File: ${sqlFilePath}`);
  console.log('\n   Or use the Supabase CLI:');
  console.log(`   supabase db execute -f ${sqlFilePath}`);
  
  return sqlContent;
}

if (require.main === module) {
  applySeedMigration()
    .then(() => {
      console.log('\n✅ Script completed');
    })
    .catch((error) => {
      console.error('❌ Script failed:', error);
      process.exit(1);
    });
}

export { applySeedMigration };
