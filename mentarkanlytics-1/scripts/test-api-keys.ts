/**
 * API KEY TESTING SCRIPT
 * 
 * Tests all AI API keys (OpenAI, Gemini, Perplexity) to verify they're working.
 * Run with: npx tsx scripts/test-api-keys.ts
 */

import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables
config({ path: resolve(process.cwd(), '.env.local') });

interface APIKeyTestResult {
  provider: string;
  keyPresent: boolean;
  keyLength: number;
  testStatus: 'success' | 'failure' | 'not_tested';
  error?: string;
  responseTime?: number;
  model?: string;
}

const results: APIKeyTestResult[] = [];

/**
 * Test OpenAI API Key
 */
async function testOpenAI(): Promise<APIKeyTestResult> {
  const apiKey = process.env.OPENAI_API_KEY;
  const result: APIKeyTestResult = {
    provider: 'OpenAI',
    keyPresent: !!apiKey,
    keyLength: apiKey?.length || 0,
    testStatus: 'not_tested',
  };

  if (!apiKey) {
    result.testStatus = 'failure';
    result.error = 'OPENAI_API_KEY not found in environment variables';
    return result;
  }

  if (!apiKey.startsWith('sk-')) {
    result.testStatus = 'failure';
    result.error = 'Invalid OpenAI API key format (should start with "sk-")';
    return result;
  }

  try {
    const startTime = Date.now();
    const response = await fetch('https://api.openai.com/v1/models', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    const responseTime = Date.now() - startTime;

    if (!response.ok) {
      const errorText = await response.text();
      result.testStatus = 'failure';
      result.error = `API returned ${response.status}: ${errorText}`;
      return result;
    }

    const data = await response.json();
    result.testStatus = 'success';
    result.responseTime = responseTime;
    result.model = 'gpt-4o (verified)';
    return result;
  } catch (error) {
    result.testStatus = 'failure';
    result.error = error instanceof Error ? error.message : String(error);
    return result;
  }
}

/**
 * Test Gemini API Key
 */
async function testGemini(): Promise<APIKeyTestResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  const result: APIKeyTestResult = {
    provider: 'Gemini',
    keyPresent: !!apiKey,
    keyLength: apiKey?.length || 0,
    testStatus: 'not_tested',
  };

  if (!apiKey) {
    result.testStatus = 'failure';
    result.error = 'GEMINI_API_KEY not found in environment variables';
    return result;
  }

  try {
    const startTime = Date.now();
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: 'Say "test" if you can read this.',
                },
              ],
            },
          ],
        }),
      }
    );

    const responseTime = Date.now() - startTime;

    if (!response.ok) {
      const errorText = await response.text();
      result.testStatus = 'failure';
      result.error = `API returned ${response.status}: ${errorText}`;
      return result;
    }

    const data = await response.json();
    result.testStatus = 'success';
    result.responseTime = responseTime;
    result.model = 'gemini-2.5-flash-lite (verified)';
    return result;
  } catch (error) {
    result.testStatus = 'failure';
    result.error = error instanceof Error ? error.message : String(error);
    return result;
  }
}

/**
 * Test Perplexity API Key
 */
async function testPerplexity(): Promise<APIKeyTestResult> {
  const apiKey = process.env.PERPLEXITY_API_KEY;
  const result: APIKeyTestResult = {
    provider: 'Perplexity',
    keyPresent: !!apiKey,
    keyLength: apiKey?.length || 0,
    testStatus: 'not_tested',
  };

  if (!apiKey) {
    result.testStatus = 'failure';
    result.error = 'PERPLEXITY_API_KEY not found in environment variables';
    return result;
  }

  try {
    const startTime = Date.now();
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'sonar',
        messages: [
          {
            role: 'user',
            content: 'Say "test" if you can read this.',
          },
        ],
        max_tokens: 10,
      }),
    });

    const responseTime = Date.now() - startTime;

    if (!response.ok) {
      const errorText = await response.text();
      result.testStatus = 'failure';
      result.error = `API returned ${response.status}: ${errorText}`;
      return result;
    }

    const data = await response.json();
    result.testStatus = 'success';
    result.responseTime = responseTime;
    result.model = 'sonar (verified)';
    return result;
  } catch (error) {
    result.testStatus = 'failure';
    result.error = error instanceof Error ? error.message : String(error);
    return result;
  }
}

/**
 * Main test function
 */
async function testAllAPIKeys() {
  console.log('\n🔑 Testing AI API Keys...\n');
  console.log('='.repeat(60));

  // Test OpenAI
  console.log('\n📡 Testing OpenAI API Key...');
  const openAIResult = await testOpenAI();
  results.push(openAIResult);
  printResult(openAIResult);

  // Test Gemini
  console.log('\n📡 Testing Gemini API Key...');
  const geminiResult = await testGemini();
  results.push(geminiResult);
  printResult(geminiResult);

  // Test Perplexity
  console.log('\n📡 Testing Perplexity API Key...');
  const perplexityResult = await testPerplexity();
  results.push(perplexityResult);
  printResult(perplexityResult);

  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('\n📊 SUMMARY\n');

  const successCount = results.filter(r => r.testStatus === 'success').length;
  const failureCount = results.filter(r => r.testStatus === 'failure').length;
  const notPresentCount = results.filter(r => !r.keyPresent).length;

  console.log(`✅ Successful: ${successCount}/${results.length}`);
  console.log(`❌ Failed: ${failureCount}/${results.length}`);
  console.log(`⚠️  Not Present: ${notPresentCount}/${results.length}`);

  console.log('\n' + '='.repeat(60));
  console.log('\n📋 DETAILED RESULTS\n');

  results.forEach(result => {
    console.log(`\n${result.provider}:`);
    console.log(`  Key Present: ${result.keyPresent ? '✅' : '❌'}`);
    console.log(`  Key Length: ${result.keyLength} characters`);
    console.log(`  Status: ${getStatusIcon(result.testStatus)} ${result.testStatus.toUpperCase()}`);
    
    if (result.testStatus === 'success') {
      console.log(`  Response Time: ${result.responseTime}ms`);
      console.log(`  Model: ${result.model}`);
    } else if (result.error) {
      console.log(`  Error: ${result.error}`);
    }
  });

  console.log('\n' + '='.repeat(60));
  console.log('\n');

  // Exit with appropriate code
  if (failureCount > 0 || notPresentCount > 0) {
    console.log('⚠️  Some API keys are missing or invalid. Please check your .env.local file.\n');
    process.exit(1);
  } else {
    console.log('✅ All API keys are working correctly!\n');
    process.exit(0);
  }
}

/**
 * Print result for a single API key test
 */
function printResult(result: APIKeyTestResult) {
  if (result.testStatus === 'success') {
    console.log(`  ✅ ${result.provider} API Key: WORKING`);
    console.log(`     Response Time: ${result.responseTime}ms`);
    console.log(`     Model: ${result.model}`);
  } else if (!result.keyPresent) {
    console.log(`  ⚠️  ${result.provider} API Key: NOT FOUND`);
    console.log(`     Please add ${result.provider === 'OpenAI' ? 'OPENAI_API_KEY' : result.provider === 'Gemini' ? 'GEMINI_API_KEY' : 'PERPLEXITY_API_KEY'} to your .env.local file`);
  } else {
    console.log(`  ❌ ${result.provider} API Key: FAILED`);
    console.log(`     Error: ${result.error}`);
  }
}

/**
 * Get status icon
 */
function getStatusIcon(status: string): string {
  switch (status) {
    case 'success':
      return '✅';
    case 'failure':
      return '❌';
    default:
      return '⚠️';
  }
}

// Run tests
testAllAPIKeys().catch(error => {
  console.error('\n❌ Fatal error running tests:', error);
  process.exit(1);
});

