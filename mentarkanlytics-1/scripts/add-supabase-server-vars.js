/**
 * Script to add missing server-side Supabase variables to .env.local
 * Run: node scripts/add-supabase-server-vars.js
 */

const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');

console.log('🔧 Adding missing Supabase server-side variables...\n');

if (!fs.existsSync(envPath)) {
  console.error('❌ .env.local file not found!');
  process.exit(1);
}

// Read current file
let envContent = fs.readFileSync(envPath, 'utf-8');

// Extract NEXT_PUBLIC_SUPABASE_URL value
const urlMatch = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/);
const supabaseUrl = urlMatch ? urlMatch[1].trim().replace(/^["']|["']$/g, '') : null;

if (!supabaseUrl) {
  console.error('❌ Could not find NEXT_PUBLIC_SUPABASE_URL in .env.local');
  process.exit(1);
}

console.log('✅ Found Supabase URL:', supabaseUrl.substring(0, 40) + '...');

// Check if SUPABASE_URL already exists
if (envContent.includes('SUPABASE_URL=') && !envContent.includes('NEXT_PUBLIC_SUPABASE_URL=')) {
  console.log('⚠️  SUPABASE_URL already exists (but might be wrong format)');
}

// Check if SUPABASE_SERVICE_ROLE_KEY exists
if (envContent.includes('SUPABASE_SERVICE_ROLE_KEY=')) {
  console.log('⚠️  SUPABASE_SERVICE_ROLE_KEY already exists');
  console.log('\n📋 Current .env.local already has server-side variables.');
  console.log('   If data is still not saving, check:');
  console.log('   1. Service role key is correct (not anon key)');
  console.log('   2. Dev server was restarted after adding variables');
  process.exit(0);
}

// Add missing variables
console.log('\n📝 Adding missing variables...\n');

const linesToAdd = [
  '',
  '# Server-side Supabase (for backend API routes)',
  `SUPABASE_URL=${supabaseUrl}`,
  'SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY_HERE',
  '',
];

// Check if file ends with newline
if (!envContent.endsWith('\n')) {
  envContent += '\n';
}

envContent += linesToAdd.join('\n');

// Write back
fs.writeFileSync(envPath, envContent, 'utf-8');

console.log('✅ Added to .env.local:');
console.log('   SUPABASE_URL=' + supabaseUrl.substring(0, 40) + '...');
console.log('   SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY_HERE');
console.log('\n⚠️  IMPORTANT: Replace YOUR_SERVICE_ROLE_KEY_HERE with your actual service role key!');
console.log('\n📋 How to get service role key:');
console.log('   1. Go to Supabase Dashboard → Your Project');
console.log('   2. Click Project Settings (gear icon)');
console.log('   3. Click "API" in sidebar');
console.log('   4. Copy the "service_role" key (NOT the "anon" key!)');
console.log('   5. Replace YOUR_SERVICE_ROLE_KEY_HERE in .env.local');
console.log('\n💡 The service role key starts with "eyJ" and is much longer than the anon key.');
console.log('\n🔄 After updating, restart your dev server: npm run dev');

