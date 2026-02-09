/**
 * Verify Sentry Environment Variables
 * 
 * Tests that SENTRY_ORG and SENTRY_PROJECT match the configuration in next.config.ts
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Sentry Environment Variables...\n');

// Expected values from next.config.ts
const EXPECTED_ORG = 'mentark-tech';
const EXPECTED_PROJECT = 'mentark-analytics-web';

// Read next.config.ts to verify defaults
const nextConfigPath = path.join(__dirname, '..', 'next.config.ts');
const nextConfigContent = fs.readFileSync(nextConfigPath, 'utf8');

// Extract defaults from next.config.ts
const orgMatch = nextConfigContent.match(/org:\s*process\.env\.SENTRY_ORG\s*\|\|\s*"([^"]+)"/);
const projectMatch = nextConfigContent.match(/project:\s*process\.env\.SENTRY_PROJECT\s*\|\|\s*"([^"]+)"/);

const configOrg = orgMatch ? orgMatch[1] : null;
const configProject = projectMatch ? projectMatch[1] : null;

console.log('📋 Configuration from next.config.ts:');
console.log(`   SENTRY_ORG default: ${configOrg}`);
console.log(`   SENTRY_PROJECT default: ${configProject}\n`);

// Check .env.example if it exists
const envExamplePath = path.join(__dirname, '..', '.env.example');
let envExampleLines = [];

if (fs.existsSync(envExamplePath)) {
  const envExampleContent = fs.readFileSync(envExamplePath, 'utf8');
  envExampleLines = envExampleContent.split('\n');
  
  console.log('📄 Checking .env.example lines 18-21:\n');
  
  // Lines are 0-indexed, so line 18 is index 17
  const line18 = envExampleLines[17] || '';
  const line19 = envExampleLines[18] || '';
  const line20 = envExampleLines[19] || '';
  const line21 = envExampleLines[20] || '';
  
  console.log(`Line 18: ${line18}`);
  console.log(`Line 19: ${line19}`);
  console.log(`Line 20: ${line20}`);
  console.log(`Line 21: ${line21}\n`);
  
  // Extract values
  const orgMatch = line20.match(/SENTRY_ORG=(.+)/);
  const projectMatch = line21.match(/SENTRY_PROJECT=(.+)/);
  
  const envOrg = orgMatch ? orgMatch[1].trim() : null;
  const envProject = projectMatch ? projectMatch[1].trim() : null;
  
  console.log('✅ Verification Results:\n');
  
  // Verify SENTRY_ORG
  if (envOrg === EXPECTED_ORG && envOrg === configOrg) {
    console.log(`✅ SENTRY_ORG is correct: "${envOrg}"`);
    console.log(`   ✓ Matches expected: "${EXPECTED_ORG}"`);
    console.log(`   ✓ Matches next.config.ts default: "${configOrg}"\n`);
  } else {
    console.log(`❌ SENTRY_ORG mismatch:`);
    console.log(`   Found in .env.example: "${envOrg}"`);
    console.log(`   Expected: "${EXPECTED_ORG}"`);
    console.log(`   next.config.ts default: "${configOrg}"\n`);
  }
  
  // Verify SENTRY_PROJECT
  if (envProject === EXPECTED_PROJECT && envProject === configProject) {
    console.log(`✅ SENTRY_PROJECT is correct: "${envProject}"`);
    console.log(`   ✓ Matches expected: "${EXPECTED_PROJECT}"`);
    console.log(`   ✓ Matches next.config.ts default: "${configProject}"\n`);
  } else {
    console.log(`❌ SENTRY_PROJECT mismatch:`);
    console.log(`   Found in .env.example: "${envProject}"`);
    console.log(`   Expected: "${EXPECTED_PROJECT}"`);
    console.log(`   next.config.ts default: "${configProject}"\n`);
  }
  
  // Check SENTRY_DSN line
  if (line19.includes('SENTRY_DSN')) {
    if (line19.startsWith('#')) {
      console.log('ℹ️  SENTRY_DSN is commented out (optional)');
      console.log('   This is correct - it defaults to NEXT_PUBLIC_SENTRY_DSN\n');
    } else {
      console.log('ℹ️  SENTRY_DSN is set (optional, defaults to NEXT_PUBLIC_SENTRY_DSN)\n');
    }
  }
  
} else {
  console.log('⚠️  .env.example file not found');
  console.log('   Expected values for lines 18-21:\n');
  console.log('   Line 18: # Server-side Sentry DSN (optional, defaults to NEXT_PUBLIC_SENTRY_DSN)');
  console.log('   Line 19: # SENTRY_DSN=your-sentry-dsn-here');
  console.log(`   Line 20: SENTRY_ORG=${EXPECTED_ORG}`);
  console.log(`   Line 21: SENTRY_PROJECT=${EXPECTED_PROJECT}\n`);
}

// Summary
console.log('📊 Summary:');
console.log(`   Organization: ${EXPECTED_ORG} ${configOrg === EXPECTED_ORG ? '✅' : '❌'}`);
console.log(`   Project: ${EXPECTED_PROJECT} ${configProject === EXPECTED_PROJECT ? '✅' : '❌'}`);
console.log('\n✨ Verification complete!');

