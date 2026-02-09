import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const TEST_TIMEOUT = 10000; // 10 seconds timeout per test

// Type definitions for API responses
interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

interface OpenAIError {
  error?: {
    message?: string;
  };
}

interface OpenAIResponse {
  data?: Array<unknown>;
}

interface PerplexityResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

interface ApiTestResult {
  success: boolean;
  status?: number;
  error?: string;
  modelsCount?: number;
  provider?: string;
  details?: Record<string, ApiTestResult>;
}

interface ApiKeyResult {
  keyName: string;
  apiType: string | null;
  result: ApiTestResult;
}

// Read .env.local file
function readEnvFile() {
  const envPath = path.join(process.cwd(), '.env.local');
  
  if (!fs.existsSync(envPath)) {
    return {};
  }

  const envContent = fs.readFileSync(envPath, 'utf-8');
  const envVars: Record<string, string> = {};
  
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

// Detect API key type
function detectApiType(keyName: string, keyValue: string): string | null {
  if (!keyValue) return null;
  
  const lowerKey = keyName.toLowerCase();
  const lowerValue = keyValue.toLowerCase();
  
  if (lowerKey.includes('gemini') || lowerValue.startsWith('aiza')) {
    return 'gemini';
  }
  
  if (lowerKey.includes('openai') || lowerKey.includes('gpt') || lowerValue.startsWith('sk-')) {
    return 'openai';
  }
  
  if (lowerKey.includes('perplexity') || lowerValue.startsWith('pplx-')) {
    return 'perplexity';
  }
  
  if (keyValue.startsWith('AIza')) return 'gemini';
  if (keyValue.startsWith('sk-')) return 'openai';
  if (keyValue.startsWith('pplx-')) return 'perplexity';
  
  return 'unknown';
}

// Test Gemini API key
async function testGeminiKey(apiKey: string): Promise<ApiTestResult> {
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
      const errorData = (await response.json().catch(() => ({}))) as OpenAIError;
      return {
        success: false,
        status: response.status,
        error: errorData.error?.message || response.statusText || 'Unknown error'
      };
    }
    
    const data = (await response.json()) as GeminiResponse;
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      return { success: true, status: response.status };
    }
    
    return { success: false, error: 'Invalid response structure' };
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'AbortError') {
      return { success: false, error: 'Request timeout' };
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, error: errorMessage };
  }
}

// Test OpenAI API key
async function testOpenAIKey(apiKey: string): Promise<ApiTestResult> {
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
      const errorData = (await response.json().catch(() => ({}))) as OpenAIError;
      return {
        success: false,
        status: response.status,
        error: errorData.error?.message || response.statusText || 'Unknown error'
      };
    }
    
    const data = (await response.json()) as OpenAIResponse;
    if (data.data && Array.isArray(data.data)) {
      return { success: true, status: response.status, modelsCount: data.data.length };
    }
    
    return { success: false, error: 'Invalid response structure' };
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'AbortError') {
      return { success: false, error: 'Request timeout' };
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, error: errorMessage };
  }
}

// Test Perplexity API key
async function testPerplexityKey(apiKey: string): Promise<ApiTestResult> {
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
      const errorData = (await response.json().catch(() => ({}))) as OpenAIError;
      return {
        success: false,
        status: response.status,
        error: errorData.error?.message || response.statusText || 'Unknown error'
      };
    }
    
    const data = (await response.json()) as PerplexityResponse;
    if (data.choices?.[0]?.message?.content) {
      return { success: true, status: response.status };
    }
    
    return { success: false, error: 'Invalid response structure' };
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'AbortError') {
      return { success: false, error: 'Request timeout' };
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, error: errorMessage };
  }
}

// Test unknown API key
async function testUnknownKey(apiKey: string): Promise<ApiTestResult> {
  const results: Record<string, ApiTestResult> = {
    gemini: await testGeminiKey(apiKey),
    openai: await testOpenAIKey(apiKey),
    perplexity: await testPerplexityKey(apiKey)
  };
  
  const working = Object.entries(results).find(([, result]) => result.success);
  
  if (working) {
    const [provider, result] = working;
    return { ...result, provider };
  }
  
  return { success: false, error: 'Failed all provider tests', details: results };
}

/**
 * API Keys Test Endpoint
 * Only available in development mode
 */
export async function GET() {
  // Only allow in development
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Test routes are only available in development mode' },
      { status: 404 }
    );
  }

  try {
    const envVars = readEnvFile();
    
    if (Object.keys(envVars).length === 0) {
      return NextResponse.json({
        error: 'No environment variables found in .env.local'
      }, { status: 404 });
    }
    
    // Find API keys numbered 1-14
    const apiKeys: Array<{ name: string; value: string }> = [];
    for (let i = 1; i <= 14; i++) {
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
          break;
        }
      }
    }

    // Also check common non-numbered key names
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
      return NextResponse.json({
        error: 'No API keys found. Supported patterns: API_KEY_1..API_KEY_14 (and GEMINI_/OPENAI_/PERPLEXITY_ variants), or OPENAI_API_KEY / GEMINI_API_KEY / PERPLEXITY_API_KEY',
        availableKeys: Object.keys(envVars).filter(k => 
          k.toLowerCase().includes('api') || k.toLowerCase().includes('key')
        )
      });
    }
    
    const results: ApiKeyResult[] = [];
    
    for (const { name, value } of apiKeys) {
      if (!value || value.trim() === '') {
        results.push({
          keyName: name,
          apiType: 'empty',
          result: { success: false, error: 'Empty API key' }
        });
        continue;
      }
      
      const apiType = detectApiType(name, value);
      let result;
      
      switch (apiType) {
        case 'gemini':
          result = await testGeminiKey(value);
          break;
        case 'openai':
          result = await testOpenAIKey(value);
          break;
        case 'perplexity':
          result = await testPerplexityKey(value);
          break;
        default:
          result = await testUnknownKey(value);
      }
      
      results.push({ keyName: name, apiType, result });
      
      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    const successful = results.filter(r => r.result.success);
    const failed = results.filter(r => !r.result.success);
    
    return NextResponse.json({
      summary: {
        total: results.length,
        successful: successful.length,
        failed: failed.length
      },
      results: results.map(({ keyName, apiType, result }) => ({
        keyName,
        apiType: apiType || 'unknown',
        success: result.success,
        status: result.status,
        error: result.error,
        provider: result.provider
      }))
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({
      error: 'Failed to test API keys',
      message: errorMessage
    }, { status: 500 });
  }
}

