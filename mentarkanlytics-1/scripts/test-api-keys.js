const fs = require('fs');
const path = require('path');

// Test configuration
const TEST_TIMEOUT = 10000; // 10 seconds timeout per test

// Read .env.local file
function readEnvFile() {
  const envPath = path.join(__dirname, '..', '.env.local');
  
  if (!fs.existsSync(envPath)) {
    console.error('❌ .env.local file not found!');
    console.log(`Expected location: ${envPath}`);
    return {};
  }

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
  
  return envVars;
}

// Detect API key type based on key name and value
function detectApiType(keyName, keyValue) {
  if (!keyValue) return null;
  
  const lowerKey = keyName.toLowerCase();
  const lowerValue = keyValue.toLowerCase();
  
  // Gemini API keys typically start with AIza
  if (lowerKey.includes('gemini') || lowerValue.startsWith('aiza')) {
    return 'gemini';
  }
  
  // OpenAI API keys typically start with sk-
  if (lowerKey.includes('openai') || lowerKey.includes('gpt') || lowerValue.startsWith('sk-')) {
    return 'openai';
  }
  
  // Perplexity API keys typically start with pplx-
  if (lowerKey.includes('perplexity') || lowerValue.startsWith('pplx-')) {
    return 'perplexity';
  }
  
  // Try to detect by prefix
  if (keyValue.startsWith('AIza')) return 'gemini';
  if (keyValue.startsWith('sk-')) return 'openai';
  if (keyValue.startsWith('pplx-')) return 'perplexity';
  
  return 'unknown';
}

// Test Gemini API key
async function testGeminiKey(apiKey) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TEST_TIMEOUT);
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Say "test" and nothing else.' }] }],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 50,
          }
        }),
        signal: controller.signal
      }
    );
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        status: response.status,
        error: errorData.error?.message || response.statusText || 'Unknown error'
      };
    }
    
    const data = await response.json();
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      return { success: true, status: response.status };
    }
    
    return { success: false, error: 'Invalid response structure' };
  } catch (error) {
    if (error.name === 'AbortError') {
      return { success: false, error: 'Request timeout' };
    }
    return { success: false, error: error.message };
  }
}

// Test OpenAI API key
async function testOpenAIKey(apiKey) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TEST_TIMEOUT);
    
    const response = await fetch('https://api.openai.com/v1/models', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      },
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        status: response.status,
        error: errorData.error?.message || response.statusText || 'Unknown error'
      };
    }
    
    const data = await response.json();
    if (data.data && Array.isArray(data.data)) {
      return { success: true, status: response.status, modelsCount: data.data.length };
    }
    
    return { success: false, error: 'Invalid response structure' };
  } catch (error) {
    if (error.name === 'AbortError') {
      return { success: false, error: 'Request timeout' };
    }
    return { success: false, error: error.message };
  }
}

// Test Perplexity API key
async function testPerplexityKey(apiKey) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TEST_TIMEOUT);
    
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'sonar-deep-research',
        messages: [
          { role: 'user', content: 'Say "test" only.' }
        ],
        max_tokens: 5
      }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        status: response.status,
        error: errorData.error?.message || response.statusText || 'Unknown error'
      };
    }
    
    const data = await response.json();
    if (data.choices?.[0]?.message?.content) {
      return { success: true, status: response.status };
    }
    
    return { success: false, error: 'Invalid response structure' };
  } catch (error) {
    if (error.name === 'AbortError') {
      return { success: false, error: 'Request timeout' };
    }
    return { success: false, error: error.message };
  }
}

// Test unknown API key (try all providers)
async function testUnknownKey(apiKey) {
  const results = {
    gemini: await testGeminiKey(apiKey),
    openai: await testOpenAIKey(apiKey),
    perplexity: await testPerplexityKey(apiKey)
  };
  
  const working = Object.entries(results).find(([_, result]) => result.success);
  
  if (working) {
    return { success: true, provider: working[0], ...working[1] };
  }
  
  return { success: false, error: 'Failed all provider tests', details: results };
}

// Main test function
async function testApiKey(keyName, apiKey) {
  const apiType = detectApiType(keyName, apiKey);
  
  console.log(`\n🔍 Testing ${keyName} (${apiType || 'unknown'} type)...`);
  
  let result;
  switch (apiType) {
    case 'gemini':
      result = await testGeminiKey(apiKey);
      break;
    case 'openai':
      result = await testOpenAIKey(apiKey);
      break;
    case 'perplexity':
      result = await testPerplexityKey(apiKey);
      break;
    default:
      result = await testUnknownKey(apiKey);
  }
  
  return { keyName, apiType, result };
}

// Main execution
async function main() {
  console.log('🚀 API Key Tester');
  console.log('='.repeat(60));
  
  const envVars = readEnvFile();
  
  if (Object.keys(envVars).length === 0) {
    console.error('\n❌ No environment variables found in .env.local');
    return;
  }
  
  // Find API keys numbered 1-14
  const apiKeys = [];
  for (let i = 1; i <= 14; i++) {
    // Try different naming patterns
    const patterns = [
      `API_KEY_${i}`,
      `GEMINI_API_KEY_${i}`,
      `OPENAI_API_KEY_${i}`,
      `PERPLEXITY_API_KEY_${i}`,
      `GEMINI_${i}`,
      `OPENAI_${i}`,
      `PERPLEXITY_${i}`,
      `KEY_${i}`,
      `API_${i}`
    ];
    
    for (const pattern of patterns) {
      if (envVars[pattern]) {
        apiKeys.push({ name: pattern, value: envVars[pattern] });
        break; // Found one, move to next number
      }
    }
  }
  
  // Also check common non-numbered key names (so users can keep simple names)
  const commonNames = [
    'OPENAI_API_KEY',
    'GEMINI_API_KEY',
    'PERPLEXITY_API_KEY',
    'API_KEY'
  ];
  for (const name of commonNames) {
    if (envVars[name] && !apiKeys.find(k => k.name === name)) {
      apiKeys.push({ name, value: envVars[name] });
    }
  }
  
  // Also check for any other API key patterns
  Object.keys(envVars).forEach(key => {
    const lowerKey = key.toLowerCase();
    // Ignore Supabase and other non-provider secrets
    if (lowerKey.includes('supabase')) return;
    
    // Provider-specific keys (even without digits)
    if ((lowerKey.includes('openai') || lowerKey.includes('gemini') || lowerKey.includes('perplexity')) &&
        (lowerKey.includes('api') || lowerKey.includes('key')) &&
        !apiKeys.find(k => k.name === key)) {
      apiKeys.push({ name: key, value: envVars[key] });
      return;
    }
    
    // Legacy behavior: include numbered keys 1-14 for generic api/key patterns
    if ((lowerKey.includes('api') || lowerKey.includes('key')) &&
        !apiKeys.find(k => k.name === key)) {
      const match = key.match(/(\d+)/);
      if (match) {
        const num = parseInt(match[1]);
        if (num >= 1 && num <= 14) {
          apiKeys.push({ name: key, value: envVars[key] });
        }
      }
    }
  });
  
  if (apiKeys.length === 0) {
    console.log('\n⚠️  No API keys found.');
    console.log('   Supported patterns include:');
    console.log('   - API_KEY_1..API_KEY_14 (and GEMINI_/OPENAI_/PERPLEXITY_ variants)');
    console.log('   - OPENAI_API_KEY / GEMINI_API_KEY / PERPLEXITY_API_KEY');
    console.log('\nFound environment variables:');
    Object.keys(envVars).forEach(key => {
      if (key.toLowerCase().includes('api') || key.toLowerCase().includes('key')) {
        console.log(`  - ${key}`);
      }
    });
    return;
  }
  
  console.log(`\n📋 Found ${apiKeys.length} API key(s) to test\n`);
  
  const results = [];
  
  for (const { name, value } of apiKeys) {
    if (!value || value.trim() === '') {
      results.push({
        keyName: name,
        apiType: 'empty',
        result: { success: false, error: 'Empty API key' }
      });
      continue;
    }
    
    const result = await testApiKey(name, value);
    results.push(result);
    
    // Small delay between tests
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  // Print summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 TEST RESULTS SUMMARY');
  console.log('='.repeat(60));
  
  const successful = results.filter(r => r.result.success);
  const failed = results.filter(r => !r.result.success);
  
  console.log(`\n✅ Working: ${successful.length}/${results.length}`);
  console.log(`❌ Failed: ${failed.length}/${results.length}`);
  
  console.log('\n✅ WORKING API KEYS:');
  successful.forEach(({ keyName, apiType, result }) => {
    console.log(`  ✓ ${keyName} (${apiType}) - Status: ${result.status || 'OK'}`);
  });
  
  console.log('\n❌ FAILED API KEYS:');
  failed.forEach(({ keyName, apiType, result }) => {
    console.log(`  ✗ ${keyName} (${apiType || 'unknown'})`);
    console.log(`    Error: ${result.error || 'Unknown error'}`);
    if (result.status) {
      console.log(`    Status: ${result.status}`);
    }
  });
  
  console.log('\n' + '='.repeat(60));
}

// Run the tests
main().catch(error => {
  console.error('\n❌ Fatal error:', error);
  process.exit(1);
});

