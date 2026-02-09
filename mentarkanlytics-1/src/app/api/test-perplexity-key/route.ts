/**
 * Simple Perplexity API Key Test
 * 
 * Tests if PERPLEXITY_API_KEY is configured and working
 */

import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // Only allow in development
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Test routes are only available in development mode' },
      { status: 404 }
    );
  }

  const apiKey = (process.env.PERPLEXITY_API_KEY || '').trim().replace(/^["']|["']$/g, '');

  // Check if API key is set
  if (!apiKey) {
    return NextResponse.json({
      success: false,
      error: 'PERPLEXITY_API_KEY environment variable is not set',
      message: 'Please add PERPLEXITY_API_KEY to your .env.local file',
      apiKeyStatus: 'missing',
    }, { status: 500 });
  }

  // Test API key with a simple call
  try {
    const testResponse = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      body: JSON.stringify({
        model: 'sonar',
        messages: [
          {
            role: 'user',
            content: 'Say "API key is working" if you can read this. Return only that phrase.',
          },
        ],
        max_tokens: 50,
      }),
    });

    if (!testResponse.ok) {
      const errorText = await testResponse.text();
      let errorMessage = `API call failed with status ${testResponse.status}`;

      if (testResponse.status === 401) {
        errorMessage = 'Invalid API key - authentication failed';
      } else if (testResponse.status === 429) {
        errorMessage = 'Rate limit exceeded - API key is valid but rate limited';
      } else if (testResponse.status === 400) {
        errorMessage = 'Bad request - check API key format';
      }

      return NextResponse.json({
        success: false,
        error: errorMessage,
        status: testResponse.status,
        statusText: testResponse.statusText,
        apiKeyStatus: testResponse.status === 401 ? 'invalid' : 'error',
        responseBody: errorText.substring(0, 500),
      }, { status: testResponse.status });
    }

    const data = await testResponse.json();
    const content = data.choices?.[0]?.message?.content || '';

    return NextResponse.json({
      success: true,
      message: 'Perplexity API key is working! ✅',
      apiKeyStatus: 'valid',
      testResponse: content,
      model: data.model || 'sonar',
      usage: data.usage ? {
        prompt_tokens: data.usage.prompt_tokens,
        completion_tokens: data.usage.completion_tokens,
        total_tokens: data.usage.total_tokens,
      } : undefined,
      nextSteps: [
        'API key is valid and working',
        'You can now test all models at /api/test-perplexity',
        'Start integrating Perplexity models into your use cases',
      ],
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to connect to Perplexity API',
      message: error instanceof Error ? error.message : String(error),
      apiKeyStatus: 'connection_error',
      troubleshooting: [
        'Check your internet connection',
        'Verify the API key is correct',
        'Check if Perplexity API is accessible from your network',
      ],
    }, { status: 500 });
  }
}
