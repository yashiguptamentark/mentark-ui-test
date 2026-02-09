/**
 * Quick script to verify Supabase connection configuration
 * Run: node scripts/check-supabase-connection.js
 */

const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');

console.log('🔍 Checking Supabase Configuration...\n');
console.log('='.repeat(60));

// Check if .env.local exists
if (!fs.existsSync(envPath)) {
  console.error('❌ .env.local file NOT FOUND');
  console.log(`\nExpected location: ${envPath}`);
  console.log('\n📝 ACTION REQUIRED:');
  console.log('1. Create .env.local file in mentark-analytics-app/ directory');
  console.log('2. Add the following:');
  console.log('   SUPABASE_URL=https://your-project.supabase.co');
  console.log('   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key');
  console.log('\n💡 Get these values from:');
  console.log('   - Supabase Dashboard → Project Settings → API');
  process.exit(1);
}

console.log('✅ .env.local file found\n');

// Read environment variables
const envContent = fs.readFileSync(envPath, 'utf-8');
const envVars = {};

envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const [key, ...valueParts] = trimmed.split('=');
    if (key && valueParts.length > 0) {
      const value = valueParts.join('=').trim().replace(/^["']|["']$/g, '');
      envVars[key.trim()] = value;
    }
  }
});

// Check SUPABASE_URL
const supabaseUrl = envVars.SUPABASE_URL;
if (!supabaseUrl) {
  console.error('❌ SUPABASE_URL not found in .env.local');
  console.log('\n📝 Add this line to .env.local:');
  console.log('   SUPABASE_URL=https://your-project.supabase.co');
} else {
  console.log('✅ SUPABASE_URL found');
  console.log(`   ${supabaseUrl.substring(0, 30)}...`);
  if (!supabaseUrl.startsWith('https://')) {
    console.warn('⚠️  Warning: URL should start with https://');
  }
}

// Check SUPABASE_SERVICE_ROLE_KEY
const serviceRoleKey = envVars.SUPABASE_SERVICE_ROLE_KEY;
if (!serviceRoleKey) {
  console.error('\n❌ SUPABASE_SERVICE_ROLE_KEY not found in .env.local');
  console.log('\n📝 Add this line to .env.local:');
  console.log('   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key');
  console.log('\n⚠️  IMPORTANT: Use SERVICE ROLE KEY, not anon key!');
  console.log('   Service role key starts with: eyJ...');
} else {
  console.log('\n✅ SUPABASE_SERVICE_ROLE_KEY found');
  console.log(`   ${serviceRoleKey.substring(0, 20)}...`);
  if (!serviceRoleKey.startsWith('eyJ')) {
    console.warn('⚠️  Warning: Service role key should start with "eyJ"');
  }
  if (serviceRoleKey.length < 100) {
    console.warn('⚠️  Warning: Service role key seems too short');
  }
}

console.log('\n' + '='.repeat(60));

if (supabaseUrl && serviceRoleKey) {
  console.log('\n✅ Configuration looks good!');
  console.log('\n📋 Next steps:');
  console.log('1. Restart your dev server: npm run dev');
  console.log('2. Complete a diagnostic');
  console.log('3. Check Supabase tables for data');
  console.log('\n💡 To verify data, run in Supabase SQL Editor:');
  console.log('   SELECT COUNT(*) FROM diagnostic_sessions;');
  console.log('   SELECT COUNT(*) FROM diagnostic_responses_raw;');
} else {
  console.log('\n❌ Configuration incomplete');
  console.log('   Fix the issues above and run this script again');
  process.exit(1);
}

