/**
 * Test Sentry Configuration
 * 
 * This script checks if Sentry is properly configured
 */

// Load .env.local file
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envFile = fs.readFileSync(envPath, 'utf8');
  envFile.split('\n').forEach(line => {
    const trimmedLine = line.trim();
    if (trimmedLine && !trimmedLine.startsWith('#')) {
      const [key, ...valueParts] = trimmedLine.split('=');
      if (key && valueParts.length > 0) {
        const value = valueParts.join('=').trim();
        process.env[key.trim()] = value;
      }
    }
  });
}

console.log('\n🔍 Checking Sentry Configuration...\n');

// Check environment variables
const requiredVars = [
  'NEXT_PUBLIC_SENTRY_DSN',
  'SENTRY_DSN',
  'SENTRY_ORG',
  'SENTRY_PROJECT'
];

let allPresent = true;

requiredVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: ${value.substring(0, 50)}...`);
  } else {
    console.log(`❌ ${varName}: NOT SET`);
    allPresent = false;
  }
});

console.log('\n');

if (!allPresent) {
  console.log('⚠️  Missing environment variables!');
  console.log('📝 Create .env.local file with:');
  console.log(`
NEXT_PUBLIC_SENTRY_DSN=https://c04ed612f48248d439c5817c4e6f6fc5@o4510153377841152.ingest.de.sentry.io/4510611625082960
SENTRY_DSN=https://c04ed612f48248d439c5817c4e6f6fc5@o4510153377841152.ingest.de.sentry.io/4510611625082960
SENTRY_ORG=mentark-tech
SENTRY_PROJECT=mentark-analytics-web
  `);
  process.exit(1);
} else {
  console.log('✅ All environment variables are set!');
  console.log('\n📋 Next steps:');
  console.log('1. Make sure your dev server is running: npm run dev');
  console.log('2. Visit: http://localhost:3000/sentry-example-page');
  console.log('3. Click "Throw Sample Error" button');
  console.log('4. Check Sentry dashboard: https://mentark-tech.sentry.io/issues/?project=4510611625082960');
}

