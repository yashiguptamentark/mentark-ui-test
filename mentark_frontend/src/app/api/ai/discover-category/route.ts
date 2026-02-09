/**
 * API Route: AI Category Discovery
 * 
 * Handles multi-model AI discovery for both NEET and JEE Possibility categories
 * Strategy: OpenAI (primary) → Gemini (fallback) → Static (fallback)
 * Perplexity used for fact-checking if needed
 */

import { NextRequest, NextResponse } from 'next/server';
import { generateMasterPrompt as generateNEETPrompt } from '@/lib/possibility/neet/ai-discovery';
import { generateMasterPrompt as generateJEEPrompt } from '@/lib/possibility/jee/ai-discovery';
import type { MedicalPossibilityContext } from '@/lib/possibility/neet/ai-discovery';
import type { EngineeringPossibilityContext } from '@/lib/possibility/jee/ai-discovery';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS, createRateLimitHeaders } from '@/lib/middleware/rateLimit';
import { generateCacheKeyWithHash, warmCache } from '@/lib/redis/cacheUtils';

export const maxDuration = 30; // 30 seconds max for AI calls

interface AICategoryDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

const neetCategoryNames: Record<string, string> = {
  clinical_medicine: 'Clinical Medicine Paths (MBBS, BDS, etc.)',
  allied_health_clinical: 'Allied Health & Clinical Support',
  biology_research_science: 'Biology-Driven Science & Research',
  pharma_biotech_industry: 'Pharma, Biotech & Health Industry',
  public_health_community: 'Public Health, Policy & Community Care',
  flexible_transition_medical: 'Flexible / Transition Medical Paths',
};

const jeeCategoryNames: Record<string, string> = {
  core_engineering_tech: 'Core Engineering & Technology Paths (B.Tech/B.E.)',
  applied_sciences_academics: 'Applied Sciences & Academic Paths',
  industry_practical: 'Industry-Focused & Practical Paths',
  computing_digital_first: 'Computing & Digital-First Paths',
  govt_technical_services: 'Government & Technical Service Paths',
  flexible_transition: 'Flexible / Transition Paths',
};

function generateMasterPrompt(
  context: MedicalPossibilityContext | EngineeringPossibilityContext,
  categoryId: string,
  examType: 'neet' | 'jee' = 'neet'
): string {
  if (examType === 'jee') {
    return generateJEEPrompt(context as EngineeringPossibilityContext, categoryId as any);
  }
  return generateNEETPrompt(context as MedicalPossibilityContext, categoryId as any);
}

async function callOpenAI(prompt: string, examType: 'neet' | 'jee' = 'neet'): Promise<AICategoryDiscovery | null> {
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
              content: examType === 'jee' 
                ? 'You are an Engineering Path Cartographer helping JEE students understand engineering and technical career paths. Return ONLY valid JSON, no markdown, no explanations. Be factual and neutral.'
                : 'You are a Medical Path Cartographer helping NEET students understand healthcare career paths. Return ONLY valid JSON, no markdown, no explanations. Be factual and neutral.'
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
        logger.warn(`OpenAI ${model} failed`, { statusText: response.statusText });
        continue;
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (!content) continue;

      // Parse JSON (handle both json_object format and text format)
      let parsed: any;
      try {
        parsed = typeof content === 'string' ? JSON.parse(content) : content;
      } catch {
        // Try to extract JSON from markdown code blocks
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        } else {
          continue;
        }
      }

      // Validate structure
      if (validateDiscovery(parsed)) {
        return parsed as AICategoryDiscovery;
      }
    } catch (error) {
      logger.warn(`OpenAI ${model} error`, { error: error instanceof Error ? error.message : String(error) });
      continue;
    }
  }

  return null;
}

/**
 * Fact-check using Perplexity (optional enhancement)
 * Can be used to verify factual claims about paths
 */
async function factCheckWithPerplexity(
  discovery: AICategoryDiscovery,
  categoryId: string
): Promise<AICategoryDiscovery> {
  const apiKey = process.env.PERPLEXITY_API_KEY;
  if (!apiKey) return discovery; // Skip fact-checking if no key

  try {
    // For now, we'll skip Perplexity fact-checking to keep it simple
    // In production, you could send key claims to Perplexity for verification
    // This is an optional enhancement
    return discovery;
  } catch (error) {
    logger.warn('Perplexity fact-check error', { error: error instanceof Error ? error.message : String(error) });
    return discovery; // Return original if fact-check fails
  }
}

async function callGemini(prompt: string): Promise<AICategoryDiscovery | null> {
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
        logger.warn(`Gemini ${model} failed`, { statusText: response.statusText });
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

      // Validate structure
      if (validateDiscovery(parsed)) {
        return parsed as AICategoryDiscovery;
      } else {
        logger.warn(`Gemini ${model}: Invalid discovery structure`);
      }
    } catch (error) {
      logger.warn(`Gemini ${model} error`, { error: error instanceof Error ? error.message : String(error) });
      continue;
    }
  }

  return null;
}

function validateDiscovery(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  const requiredFields = [
    'what_this_path_is',
    'who_usually_feels_comfortable',
    'what_it_typically_demands',
    'what_to_be_mindful_of',
    'how_it_can_evolve'
  ];

  for (const field of requiredFields) {
    if (!Array.isArray(data[field]) || data[field].length === 0) {
      return false;
    }
    // Validate that all items are non-empty strings
    if (!data[field].every((item: any) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

export async function POST(request: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['ai-discover-category'];
  const rateLimitResult = await rateLimitMiddleware(request, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'ai-discover-category',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult; // Returns 429 response
  }

  try {
    const body = await request.json();
    const { context, categoryId, examType = 'neet' } = body;

    if (!context || !categoryId) {
      return NextResponse.json(
        { error: 'Missing context or categoryId' },
        { status: 400 }
      );
    }

    // Cache key includes endpoint, examType, categoryId, and context hash (24 hour TTL)
    const cacheKey = generateCacheKeyWithHash('ai:discover-category', examType, categoryId, context);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        const prompt = generateMasterPrompt(context, categoryId, examType);

        // Enhanced multi-model strategy with retry mechanisms
        let discovery: AICategoryDiscovery | null = null;
        const errors: Array<{ service: string; error: Error }> = [];

        // Try OpenAI with retry
        try {
          discovery = await callOpenAI(prompt, examType);
        } catch (error) {
          const err = error instanceof Error ? error : new Error(String(error));
          errors.push({ service: 'openai', error: err });
          logger.warn('OpenAI primary attempt failed', { error: err.message });
        }
        
        // Retry OpenAI with exponential backoff if it failed
        if (!discovery) {
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
              discovery = await callOpenAI(prompt, examType);
              if (discovery) break;
            } catch (error) {
              const err = error instanceof Error ? error : new Error(String(error));
              logger.warn(`OpenAI retry attempt ${attempt + 1} failed`, { error: err.message });
            }
          }
        }
        
        // Fallback to Gemini with retry if OpenAI fails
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

        // If all services failed, return error with fallback flag
        if (!discovery) {
          logger.error('All AI services failed for category', new Error('All services failed'), { categoryId });
          return {
            error: 'AI generation failed', 
            fallback: true,
            message: 'All AI services are temporarily unavailable. Static content will be shown instead.',
            errors: errors.map(e => ({ service: e.service, message: e.error.message }))
          };
        }

        return { discovery };
      },
      86400 // 24 hours TTL - AI responses are stable
    );

    // Get rate limit info for headers
    const { checkRateLimitWithStrategy } = await import('@/lib/redis/rateLimit');
    const { extractIP, extractUserId } = await import('@/lib/middleware/rateLimit');
    const identifier = extractUserId(request) || extractIP(request);
    const rateLimitInfo = await checkRateLimitWithStrategy(
      identifier,
      'ai-discover-category',
      rateLimitConfig.limit,
      rateLimitConfig.windowSeconds,
      rateLimitConfig.strategy
    );

    // Handle error response from cache
    if ('error' in result) {
      return NextResponse.json(result, { status: 503 });
    }

    return NextResponse.json(
      result,
      {
        headers: createRateLimitHeaders({
          limit: rateLimitInfo.limit,
          remaining: rateLimitInfo.remaining,
          resetAt: rateLimitInfo.resetAt,
          current: rateLimitInfo.current,
        }),
      }
    );
  } catch (error) {
    logger.error('AI Discovery API error', error as Error);
    const err = error instanceof Error ? error : new Error(String(error));
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: err.message,
        fallback: true
      },
      { status: 500 }
    );
  }
}

