/**
 * API Route: BA Y3 AI Category Discovery
 * 
 * Multi-model AI discovery for BA Y3 possibility categories
 * Strategy: OpenAI (primary) → Gemini (fallback) → Static (fallback)
 * Perplexity used for fact-checking if needed
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  buildBADiscoveryContext, 
  generateAIDiscoveryPrompt,
  parseAIDiscoveryResponse,
  getDiscoveryOrFallback,
  filterAIDiscovery,
  FALLBACK_DISCOVERIES,
  type BAAICategoryDiscovery,
} from '@/lib/analytics/ba-general-y3/ai-discovery';
import { BACategoryId } from '@/lib/analytics/ba-general-y3/types';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKeyWithHash, warmCache } from '@/lib/redis/cacheUtils';

export const maxDuration = 30;

async function callOpenAI(prompt: string): Promise<BAAICategoryDiscovery | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  // Updated: Replaced gpt-4-turbo with gpt-4o
  const models = ['gpt-4o-mini', 'gpt-4o'];
  
  for (const model of models) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: 'You are a Career Path Advisor helping BA General Year 3 students understand post-graduation paths in India. Return ONLY valid JSON, no markdown, no explanations. Be factual, neutral, and avoid motivational language.'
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

      if (!response.ok) {
        logger.warn(`OpenAI ${model} failed`, { error: response.statusText });
        continue;
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (!content) continue;

      // Parse JSON
      let parsed: any;
      try {
        parsed = typeof content === 'string' ? JSON.parse(content) : content;
      } catch {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        } else {
          continue;
        }
      }

      // Validate and parse
      const discovery = parseAIDiscoveryResponse(JSON.stringify(parsed));
      if (discovery) {
        return filterAIDiscovery(discovery);
      }
    } catch (error) {
      logger.warn(`OpenAI ${model} error`, { error: error instanceof Error ? error.message : String(error) });
      continue;
    }
  }

  return null;
}

async function callGemini(prompt: string): Promise<BAAICategoryDiscovery | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  // Migrated from gemini-2.0-flash-exp (discontinued March 31, 2026) to gemini-2.5-flash
  // Updated: Replaced gemini-1.5-flash and gemini-1.5-pro (legacy) with gemini-2.5 models
  const models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.5-pro'];
  
  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ 
              parts: [{ text: prompt + '\n\nRemember: Return ONLY valid JSON, no markdown formatting.' }] 
            }],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 2000,
              responseMimeType: 'application/json'
            }
          })
        }
      );

      if (!response.ok) {
        logger.warn(`Gemini ${model} failed`, { error: response.statusText });
        continue;
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!content) continue;

      // Parse JSON
      let parsed: any;
      try {
        parsed = typeof content === 'string' ? JSON.parse(content) : content;
      } catch {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        } else {
          continue;
        }
      }

      // Validate and parse
      const discovery = parseAIDiscoveryResponse(JSON.stringify(parsed));
      if (discovery) {
        return filterAIDiscovery(discovery);
      }
    } catch (error) {
      logger.warn(`Gemini ${model} error`, { error: error instanceof Error ? error.message : String(error) });
      continue;
    }
  }

  return null;
}

async function callPerplexity(prompt: string, categoryId: BACategoryId): Promise<BAAICategoryDiscovery | null> {
  const apiKey = process.env.PERPLEXITY_API_KEY;
  if (!apiKey) return null;

  try {
    // Perplexity for fact-checking (optional enhancement)
    // For now, we'll skip Perplexity as it's more for fact-checking than generation
    // This can be enabled later for verification
    return null;
  } catch (error) {
    logger.warn('Perplexity error', { error: error instanceof Error ? error.message : String(error) });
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

  let categoryId: BACategoryId | null = null;
  
  try {
    const body = await request.json();
    const { context, categoryId: bodyCategoryId } = body;
    categoryId = bodyCategoryId as BACategoryId;

    if (!context || !categoryId) {
      return NextResponse.json(
        { error: 'Missing context or categoryId' },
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
    const validCategoryId: BACategoryId = categoryId;

    // Cache key includes endpoint, categoryId, and context hash (24 hour TTL)
    const cacheKey = generateCacheKeyWithHash('ai:ba-y3:discover-category', validCategoryId, context);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Build discovery context
        const discoveryContext = buildBADiscoveryContext(
          validCategoryId,
          context.categoryLabel || validCategoryId,
          context.domainScores,
          context.readinessIndicators,
          context.financialPressureSignal || 0,
          context.initiativeSignal || 0
        );

        // Generate prompt
        const prompt = generateAIDiscoveryPrompt(discoveryContext);

        // Multi-model strategy with retry
        let discovery: BAAICategoryDiscovery | null = null;
        const errors: Array<{ service: string; error: Error }> = [];

        // Try OpenAI with retry
        try {
          discovery = await callOpenAI(prompt);
        } catch (error) {
          const err = error instanceof Error ? error : new Error(String(error));
          errors.push({ service: 'openai', error: err });
          logger.warn('OpenAI primary attempt failed', { error: err.message });
        }
        
        // Retry OpenAI
        if (!discovery) {
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
              discovery = await callOpenAI(prompt);
              if (discovery) break;
            } catch (error) {
              const err = error instanceof Error ? error : new Error(String(error));
              logger.warn(`OpenAI retry attempt ${attempt + 1} failed`, { error: err.message });
            }
          }
        }
        
        // Fallback to Gemini
        if (!discovery) {
          try {
            discovery = await callGemini(prompt);
          } catch (error) {
            const err = error instanceof Error ? error : new Error(String(error));
            errors.push({ service: 'gemini', error: err });
            logger.warn('Gemini fallback attempt failed', { error: err.message });
          }
          
          // Retry Gemini
          if (!discovery) {
            for (let attempt = 0; attempt < 2; attempt++) {
              try {
                await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
                discovery = await callGemini(prompt);
                if (discovery) break;
              } catch (error) {
                const err = error instanceof Error ? error : new Error(String(error));
                logger.warn(`Gemini retry attempt ${attempt + 1} failed`, { error: err.message });
              }
            }
          }
        }

        // Use fallback if all services failed
        if (!discovery) {
          logger.warn('All AI services failed, using fallback for category', { error: 'All services failed', categoryId: validCategoryId });
          discovery = FALLBACK_DISCOVERIES[validCategoryId];
        }

        // Ensure we have valid discovery
        const finalDiscovery = getDiscoveryOrFallback(validCategoryId, discovery);

        return { 
          discovery: finalDiscovery,
          fallback: !discovery || discovery === FALLBACK_DISCOVERIES[validCategoryId],
          errors: errors.length > 0 ? errors.map(e => ({ service: e.service, message: e.error.message })) : undefined
        };
      },
      86400 // 24 hours TTL
    );

    return NextResponse.json(result);

  } catch (error) {
    logger.error('BA Y3 AI Discovery API error', error as Error);
    const err = error instanceof Error ? error : new Error(String(error));
    
    // Return fallback on error (use stored categoryId or default)
    const fallbackCategoryId = categoryId || 'government_public_service';
    return NextResponse.json(
      { 
        discovery: FALLBACK_DISCOVERIES[fallbackCategoryId] || FALLBACK_DISCOVERIES.government_public_service,
        fallback: true,
        error: 'Internal server error',
        message: err.message
      },
      { status: 200 } // Return 200 with fallback
    );
  }
}

