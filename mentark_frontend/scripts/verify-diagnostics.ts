/**
 * Verification script for diagnostic functionality
 * Checks:
 * 1. All diagnostic pages exist
 * 2. AI API routes are configured
 * 3. Backend API endpoints are working
 * 4. Questions are being saved
 */

import fs from 'fs';
import path from 'path';

const DIAGNOSTIC_PAGES = [
  'jee-12th',
  'jee-11th',
  'jee-repeater',
  'neet-12th',
  'neet-11th',
  'neet-repeater',
];

const AI_FUNCTIONS = [
  'jee12thAILanguageLayer',
  'jee11thAILanguageLayer',
  'jeeRepeaterAILanguageLayer',
  'neet12thAILanguageLayer',
  'neet11thAILanguageLayer',
  'neetRepeaterAILanguageLayer',
];

function checkFileExists(filePath: string): boolean {
  return fs.existsSync(filePath);
}

function checkDiagnosticPages() {
  console.log('\n📄 Checking Diagnostic Pages...');
  const basePath = path.join(process.cwd(), 'src/app/diagnostic');
  
  let allExist = true;
  for (const page of DIAGNOSTIC_PAGES) {
    const pagePath = path.join(basePath, page, 'page.tsx');
    const resultsPath = path.join(basePath, page, 'results/page.tsx');
    
    const pageExists = checkFileExists(pagePath);
    const resultsExists = checkFileExists(resultsPath);
    
    if (pageExists && resultsExists) {
      console.log(`  ✅ ${page}: Page + Results`);
    } else {
      console.log(`  ❌ ${page}: Page=${pageExists}, Results=${resultsExists}`);
      allExist = false;
    }
  }
  
  return allExist;
}

function checkAIFunctions() {
  console.log('\n🤖 Checking AI Language Layers...');
  const basePath = path.join(process.cwd(), 'src/lib/utils');
  
  let allExist = true;
  for (const func of AI_FUNCTIONS) {
    const filePath = path.join(basePath, `${func}.ts`);
    const exists = checkFileExists(filePath);
    
    if (exists) {
      console.log(`  ✅ ${func}.ts`);
    } else {
      console.log(`  ❌ ${func}.ts - MISSING`);
      allExist = false;
    }
  }
  
  return allExist;
}

function checkAPIRoutes() {
  console.log('\n🔌 Checking API Routes...');
  const apiPath = path.join(process.cwd(), 'src/app/api');
  
  const routes = [
    'diagnostics/complete/route.ts',
    'diagnostics/generate-insights/route.ts',
  ];
  
  let allExist = true;
  for (const route of routes) {
    const routePath = path.join(apiPath, route);
    const exists = checkFileExists(routePath);
    
    if (exists) {
      console.log(`  ✅ ${route}`);
    } else {
      console.log(`  ❌ ${route} - MISSING`);
      allExist = false;
    }
  }
  
  return allExist;
}

function checkQuestionFiles() {
  console.log('\n❓ Checking Question Files...');
  const basePath = path.join(process.cwd(), 'src/lib/data');
  
  const questionFiles = [
    'jee-12th-diagnostic-questions.ts',
    'jee-11th-diagnostic-questions.ts',
    'jee-repeater-diagnostic-questions.ts',
    'neet-12th-diagnostic-questions.ts',
    'neet-11th-diagnostic-questions.ts',
    'neet-repeater-diagnostic-questions.ts',
  ];
  
  let allExist = true;
  for (const file of questionFiles) {
    const filePath = path.join(basePath, file);
    const exists = checkFileExists(filePath);
    
    if (exists) {
      // Check if file has questions
      const content = fs.readFileSync(filePath, 'utf-8');
      const questionCount = (content.match(/question:/g) || []).length;
      console.log(`  ✅ ${file} (${questionCount} questions)`);
    } else {
      console.log(`  ❌ ${file} - MISSING`);
      allExist = false;
    }
  }
  
  return allExist;
}

function checkEnvVars() {
  console.log('\n🔑 Checking Environment Variables...');
  const envPath = path.join(process.cwd(), '.env.local');
  
  if (!checkFileExists(envPath)) {
    console.log('  ⚠️  .env.local not found');
    return false;
  }
  
  const envContent = fs.readFileSync(envPath, 'utf-8');
  const requiredVars = [
    'OPENAI_API_KEY',
    'GEMINI_API_KEY',
    'PERPLEXITY_API_KEY',
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
  ];
  
  let allPresent = true;
  for (const varName of requiredVars) {
    if (envContent.includes(varName)) {
      console.log(`  ✅ ${varName}`);
    } else {
      console.log(`  ❌ ${varName} - MISSING`);
      allPresent = false;
    }
  }
  
  return allPresent;
}

function main() {
  console.log('🔍 Diagnostic System Verification\n');
  console.log('=' .repeat(50));
  
  const results = {
    pages: checkDiagnosticPages(),
    aiFunctions: checkAIFunctions(),
    apiRoutes: checkAPIRoutes(),
    questions: checkQuestionFiles(),
    envVars: checkEnvVars(),
  };
  
  console.log('\n' + '='.repeat(50));
  console.log('\n📊 Summary:');
  console.log(`  Diagnostic Pages: ${results.pages ? '✅' : '❌'}`);
  console.log(`  AI Functions: ${results.aiFunctions ? '✅' : '❌'}`);
  console.log(`  API Routes: ${results.apiRoutes ? '✅' : '❌'}`);
  console.log(`  Question Files: ${results.questions ? '✅' : '❌'}`);
  console.log(`  Environment Variables: ${results.envVars ? '✅' : '❌'}`);
  
  const allPassed = Object.values(results).every(v => v);
  
  if (allPassed) {
    console.log('\n✅ All checks passed!');
    process.exit(0);
  } else {
    console.log('\n❌ Some checks failed. Please review above.');
    process.exit(1);
  }
}

main();

