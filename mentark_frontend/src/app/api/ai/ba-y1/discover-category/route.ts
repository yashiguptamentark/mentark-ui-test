/**
 * API Route: BA Y1 AI Category Discovery
 * 
 * Multi-model AI discovery for BA Y1 possibility categories
 * Strategy: OpenAI (primary) → Gemini (fallback) → Static (fallback)
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  buildBAY1DiscoveryContext, 
  generateBAY1AIDiscoveryPrompt,
  FALLBACK_DISCOVERIES,
  type BAY1AICategoryDiscovery,
} from '@/lib/analytics/ba-general-y1/ai-discovery';
import { BAY1CategoryId } from '@/lib/analytics/ba-general-y1/types';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKeyWithHash, warmCache } from '@/lib/redis/cacheUtils';

export const maxDuration = 30;

async function callOpenAI(prompt: string): Promise<BAY1AICategoryDiscovery | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a Career Path Advisor helping BA General Year 1 students understand exploration paths in India. Return ONLY valid JSON, no markdown, no explanations. Focus on orientation, exploration, and passion/skills discovery, NOT decision-making.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) return null;

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return null;

    let parsed: any;
    try {
      parsed = typeof content === 'string' ? JSON.parse(content) : content;
    } catch {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        return null;
      }
    }

    // Validate structure
    if (parsed && typeof parsed === 'object') {
      return {
        what_this_path_is: Array.isArray(parsed.what_this_path_is) ? parsed.what_this_path_is : [],
        who_usually_feels_comfortable: Array.isArray(parsed.who_usually_feels_comfortable) ? parsed.who_usually_feels_comfortable : [],
        what_it_typically_demands: Array.isArray(parsed.what_it_typically_demands) ? parsed.what_it_typically_demands : [],
        what_to_be_mindful_of: Array.isArray(parsed.what_to_be_mindful_of) ? parsed.what_to_be_mindful_of : [],
        how_it_can_evolve: Array.isArray(parsed.how_it_can_evolve) ? parsed.how_it_can_evolve : [],
        exploration_guidance: Array.isArray(parsed.exploration_guidance) ? parsed.exploration_guidance : [],
      };
    }

    return null;
  } catch (error) {
    logger.warn('OpenAI call failed', { error: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

async function callGemini(prompt: string): Promise<BAY1AICategoryDiscovery | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    // Updated: Migrated from gemini-pro (legacy) to gemini-2.5-flash (current, cost-effective)
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) return null;

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!content) return null;

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;

    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed && typeof parsed === 'object') {
      return {
        what_this_path_is: Array.isArray(parsed.what_this_path_is) ? parsed.what_this_path_is : [],
        who_usually_feels_comfortable: Array.isArray(parsed.who_usually_feels_comfortable) ? parsed.who_usually_feels_comfortable : [],
        what_it_typically_demands: Array.isArray(parsed.what_it_typically_demands) ? parsed.what_it_typically_demands : [],
        what_to_be_mindful_of: Array.isArray(parsed.what_to_be_mindful_of) ? parsed.what_to_be_mindful_of : [],
        how_it_can_evolve: Array.isArray(parsed.how_it_can_evolve) ? parsed.how_it_can_evolve : [],
        exploration_guidance: Array.isArray(parsed.exploration_guidance) ? parsed.exploration_guidance : [],
      };
    }

    return null;
  } catch (error) {
    logger.warn('Gemini call failed', { error: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

export async function POST(request: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['ai-discover-category'];
  const rateLimitResult = await rateLimitMiddleware(request, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'ai-discover-category',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  let categoryId: BAY1CategoryId | undefined;
  try {
    const body = await request.json();
    categoryId = body.categoryId;
    const { context } = body;

    if (!context || !categoryId) {
      return NextResponse.json(
        { error: 'Context and categoryId are required' },
        { status: 400 }
      );
    }

    // TypeScript type narrowing - categoryId is guaranteed to be defined here
    if (!categoryId) {
      return NextResponse.json(
        { error: 'categoryId is required' },
        { status: 400 }
      );
    }
    const validCategoryId: BAY1CategoryId = categoryId;

    // Cache key includes endpoint, categoryId, and context hash (24 hour TTL)
    const cacheKey = generateCacheKeyWithHash('ai:ba-y1:discover-category', validCategoryId, context);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Build discovery context
        const discoveryContext = buildBAY1DiscoveryContext(
          validCategoryId,
          context.categoryLabel,
          context.domainScores,
          context.readinessIndicators
        );

        // Generate prompt
        const prompt = generateBAY1AIDiscoveryPrompt(discoveryContext);

        // Try OpenAI first
        let discovery = await callOpenAI(prompt);
        
        // Fallback to Gemini
        if (!discovery) {
          discovery = await callGemini(prompt);
        }

        // Fallback to static
        if (!discovery) {
          discovery = FALLBACK_DISCOVERIES[validCategoryId];
        }

        return {
          discovery,
          fallback: discovery === FALLBACK_DISCOVERIES[validCategoryId],
        };
      },
      86400 // 24 hours TTL
    );

    return NextResponse.json(result, { status: 200 });

  } catch (error) {
    logger.error('[API] BA Y1 AI Discovery error', error as Error);
    const err = error as Error;
    
    return NextResponse.json(
      {
        discovery: categoryId ? FALLBACK_DISCOVERIES[categoryId] : FALLBACK_DISCOVERIES.government_public_service,
        fallback: true,
        error: 'Internal server error',
        message: err.message
      },
      { status: 200 }
    );
  }
}


