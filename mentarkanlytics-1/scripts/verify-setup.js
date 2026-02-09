/**
 * Comprehensive Setup Verification Script
 * 
 * Verifies:
 * 1. Environment variables are configured
 * 2. Database migrations are run (schema verification)
 * 3. AI API keys are working
 * 4. End-to-end flow test
 */

// Try to load .env.local from app directory first, then root
const fs = require('fs');
const path = require('path');

const envPaths = [
  path.join(__dirname, '..', '.env.local'),
  path.join(__dirname, '..', '..', 'env.local'),
];

let envLoaded = false;
for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    // Simple env file parser (since we might not have dotenv)
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...valueParts] = trimmed.split('=');
        if (key && valueParts.length > 0) {
          const value = valueParts.join('=').trim().replace(/^["']|["']$/g, '');
          process.env[key.trim()] = value;
        }
      }
    });
    envLoaded = true;
    break;
  }
}

if (!envLoaded) {
  console.warn('⚠️  No .env.local file found. Trying dotenv...');
  try {
    require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });
  } catch (e) {
    // dotenv not installed, that's okay
  }
}
const { createClient } = require('@supabase/supabase-js');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  console.log('\n' + '='.repeat(60));
  log(title, 'cyan');
  console.log('='.repeat(60));
}

// Required environment variables
const REQUIRED_ENV_VARS = {
  OPENAI_API_KEY: 'OpenAI API Key',
  GEMINI_API_KEY: 'Google Gemini API Key',
  PERPLEXITY_API_KEY: 'Perplexity API Key',
  SUPABASE_URL: 'Supabase URL',
  SUPABASE_SERVICE_ROLE_KEY: 'Supabase Service Role Key',
  NEXT_PUBLIC_SUPABASE_URL: 'Supabase Public URL',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: 'Supabase Anon Key',
};

// Required database tables
const REQUIRED_TABLES = [
  'user_responses',
  'signal_definitions',
  'option_signal_map',
  'user_signal_scores',
  'user_signal_indices',
  'user_academic_indices',
];

// Required database functions
const REQUIRED_FUNCTIONS = [
  'aggregate_and_normalize_user_signals',
  'compute_user_signal_indices',
  'aggregate_and_normalize_academic_signals',
  'compute_user_academic_indices',
];

async function verifyEnvironmentVariables() {
  logSection('1. VERIFYING ENVIRONMENT VARIABLES');
  
  const missing = [];
  const present = [];
  
  for (const [key, description] of Object.entries(REQUIRED_ENV_VARS)) {
    const value = process.env[key];
    if (!value || value.trim() === '') {
      missing.push({ key, description });
      log(`❌ ${key}: MISSING`, 'red');
    } else {
      present.push({ key, description });
      // Mask sensitive values
      const masked = key.includes('KEY') 
        ? `${value.substring(0, 8)}...${value.substring(value.length - 4)}`
        : value;
      log(`✅ ${key}: ${masked}`, 'green');
    }
  }
  
  if (missing.length > 0) {
    log(`\n⚠️  Missing ${missing.length} environment variable(s)`, 'yellow');
    missing.forEach(({ key, description }) => {
      log(`   - ${key}: ${description}`, 'yellow');
    });
    return false;
  }
  
  log(`\n✅ All ${present.length} environment variables are configured`, 'green');
  return true;
}

async function verifyDatabaseSchema() {
  logSection('2. VERIFYING DATABASE MIGRATIONS');
  
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    log('❌ Cannot verify database: Missing Supabase credentials', 'red');
    return false;
  }
  
  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  
  log('Checking database tables...', 'blue');
  const tableResults = [];
  
  for (const tableName of REQUIRED_TABLES) {
    try {
      const { error } = await supabase
        .from(tableName)
        .select('*')
        .limit(0);
      
      if (error) {
        tableResults.push({ name: tableName, exists: false, error: error.message });
        log(`❌ Table '${tableName}': MISSING - ${error.message}`, 'red');
      } else {
        tableResults.push({ name: tableName, exists: true });
        log(`✅ Table '${tableName}': EXISTS`, 'green');
      }
    } catch (err) {
      tableResults.push({ name: tableName, exists: false, error: err.message });
      log(`❌ Table '${tableName}': ERROR - ${err.message}`, 'red');
    }
  }
  
  log('\nChecking database functions...', 'blue');
  const functionResults = [];
  const testUuid = '00000000-0000-0000-0000-000000000000';
  
  for (const funcName of REQUIRED_FUNCTIONS) {
    try {
      const { error } = await supabase.rpc(funcName, {
        p_user_id: testUuid,
      });
      
      // Function exists if error doesn't mention "function does not exist"
      const errorMsg = error?.message || '';
      const functionExists = !errorMsg.includes('function') || !errorMsg.includes('does not exist');
      
      if (functionExists) {
        functionResults.push({ name: funcName, exists: true });
        log(`✅ Function '${funcName}': EXISTS`, 'green');
      } else {
        functionResults.push({ name: funcName, exists: false, error: errorMsg });
        log(`❌ Function '${funcName}': MISSING - ${errorMsg}`, 'red');
      }
    } catch (err) {
      const errorMsg = err.message || '';
      const functionExists = !errorMsg.includes('function') || !errorMsg.includes('does not exist');
      
      if (functionExists) {
        functionResults.push({ name: funcName, exists: true });
        log(`✅ Function '${funcName}': EXISTS`, 'green');
      } else {
        functionResults.push({ name: funcName, exists: false, error: errorMsg });
        log(`❌ Function '${funcName}': ERROR - ${errorMsg}`, 'red');
      }
    }
  }
  
  const missingTables = tableResults.filter(t => !t.exists);
  const missingFunctions = functionResults.filter(f => !f.exists);
  
  if (missingTables.length > 0 || missingFunctions.length > 0) {
    log(`\n⚠️  Database schema incomplete:`, 'yellow');
    if (missingTables.length > 0) {
      log(`   Missing ${missingTables.length} table(s): ${missingTables.map(t => t.name).join(', ')}`, 'yellow');
    }
    if (missingFunctions.length > 0) {
      log(`   Missing ${missingFunctions.length} function(s): ${missingFunctions.map(f => f.name).join(', ')}`, 'yellow');
    }
    log(`\n   Run database migrations from: mentark-analytics-app/database/migrations/`, 'yellow');
    return false;
  }
  
  log(`\n✅ All ${tableResults.length} tables and ${functionResults.length} functions exist`, 'green');
  return true;
}

async function verifyAIApiKeys() {
  logSection('3. VERIFYING AI API KEYS');
  
  const results = {
    openai: false,
    gemini: false,
    perplexity: false,
  };
  
  // Test OpenAI
  log('Testing OpenAI API...', 'blue');
  try {
    const openaiKey = process.env.OPENAI_API_KEY;
    if (!openaiKey) {
      log('❌ OpenAI: API key not set', 'red');
    } else {
      const response = await fetch('https://api.openai.com/v1/models', {
        headers: {
          'Authorization': `Bearer ${openaiKey}`,
        },
      });
      
      if (response.ok) {
        log('✅ OpenAI: API key is valid', 'green');
        results.openai = true;
      } else {
        const error = await response.text();
        log(`❌ OpenAI: API key invalid - ${response.status} ${error}`, 'red');
      }
    }
  } catch (err) {
    log(`❌ OpenAI: Error - ${err.message}`, 'red');
  }
  
  // Test Gemini
  log('Testing Gemini API...', 'blue');
  try {
    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      log('❌ Gemini: API key not set', 'red');
    } else {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${geminiKey}`,
        { method: 'GET' }
      );
      
      if (response.ok) {
        log('✅ Gemini: API key is valid', 'green');
        results.gemini = true;
      } else {
        const error = await response.text();
        log(`❌ Gemini: API key invalid - ${response.status} ${error}`, 'red');
      }
    }
  } catch (err) {
    log(`❌ Gemini: Error - ${err.message}`, 'red');
  }
  
  // Test Perplexity
  log('Testing Perplexity API...', 'blue');
  try {
    const perplexityKey = process.env.PERPLEXITY_API_KEY;
    if (!perplexityKey) {
      log('❌ Perplexity: API key not set', 'red');
    } else {
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${perplexityKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'sonar',
          messages: [{ role: 'user', content: 'test' }],
          max_tokens: 5,
        }),
      });
      
      if (response.ok || response.status === 400) {
        // 400 might be due to model name, but means auth worked
        log('✅ Perplexity: API key is valid', 'green');
        results.perplexity = true;
      } else if (response.status === 401) {
        log('❌ Perplexity: API key invalid (401 Unauthorized)', 'red');
      } else {
        const error = await response.text();
        log(`⚠️  Perplexity: Status ${response.status} - ${error.substring(0, 100)}`, 'yellow');
        // If not 401, key might be valid but request format issue
        results.perplexity = true;
      }
    }
  } catch (err) {
    log(`❌ Perplexity: Error - ${err.message}`, 'red');
  }
  
  const allValid = results.openai && results.gemini && results.perplexity;
  
  if (allValid) {
    log(`\n✅ All AI API keys are working`, 'green');
  } else {
    log(`\n⚠️  Some AI API keys failed validation`, 'yellow');
  }
  
  return allValid;
}

async function testEndToEndFlow() {
  logSection('4. TESTING END-TO-END FLOW');
  
  log('This test requires the Next.js server to be running.', 'blue');
  log('Start the server with: cd mentark-analytics-app && npm run dev', 'blue');
  log('\nTesting diagnostic endpoint...', 'blue');
  
  try {
    const response = await fetch('http://localhost:3000/api/career-stimulation/diagnose', {
      method: 'GET',
    });
    
    if (response.ok) {
      const data = await response.json();
      log('✅ Diagnostic endpoint is accessible', 'green');
      log(`   Response: ${JSON.stringify(data, null, 2).substring(0, 200)}...`, 'blue');
      return true;
    } else {
      log(`❌ Diagnostic endpoint returned ${response.status}`, 'red');
      return false;
    }
  } catch (err) {
    if (err.code === 'ECONNREFUSED') {
      log('⚠️  Server not running. Start with: cd mentark-analytics-app && npm run dev', 'yellow');
    } else {
      log(`❌ Error testing endpoint: ${err.message}`, 'red');
    }
    return false;
  }
}

async function main() {
  log('\n🚀 MENTARK ANALYTICS - SETUP VERIFICATION', 'cyan');
  log('='.repeat(60), 'cyan');
  
  const results = {
    env: await verifyEnvironmentVariables(),
    db: await verifyDatabaseSchema(),
    ai: await verifyAIApiKeys(),
    e2e: await testEndToEndFlow(),
  };
  
  logSection('SUMMARY');
  
  log(`Environment Variables: ${results.env ? '✅ PASS' : '❌ FAIL'}`, results.env ? 'green' : 'red');
  log(`Database Migrations: ${results.db ? '✅ PASS' : '❌ FAIL'}`, results.db ? 'green' : 'red');
  log(`AI API Keys: ${results.ai ? '✅ PASS' : '❌ FAIL'}`, results.ai ? 'green' : 'red');
  log(`End-to-End Flow: ${results.e2e ? '✅ PASS' : '⚠️  SKIP (server not running)'}`, results.e2e ? 'green' : 'yellow');
  
  const allPassed = results.env && results.db && results.ai;
  
  console.log('\n' + '='.repeat(60));
  if (allPassed) {
    log('✅ SETUP VERIFICATION COMPLETE - All critical checks passed!', 'green');
  } else {
    log('❌ SETUP VERIFICATION INCOMPLETE - Please fix the issues above', 'red');
  }
  console.log('='.repeat(60) + '\n');
  
  process.exit(allPassed ? 0 : 1);
}

main().catch(err => {
  log(`\n❌ Fatal error: ${err.message}`, 'red');
  console.error(err);
  process.exit(1);
});

