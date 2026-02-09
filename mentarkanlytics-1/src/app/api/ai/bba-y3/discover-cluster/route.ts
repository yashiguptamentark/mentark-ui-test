/**
 * API Route: BBA Y3 AI Career Cluster Discovery
 * 
 * Multi-model AI discovery for BBA Y3 career clusters
 * Strategy: OpenAI (primary) → Gemini (fallback) → Static (fallback)
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  buildBBAY3DiscoveryContext, 
  generateBBAY3DiscoveryPrompt,
  parseAIDiscoveryResponse,
  getDiscoveryOrFallback,
  filterAIDiscovery,
  type BBAY3AIClusterDiscovery,
  type BBAY3ClusterId,
} from '@/lib/analytics/bba-y3-ai-discovery';
import { logger } from '@/lib/utils/logger';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKeyWithHash, warmCache } from '@/lib/redis/cacheUtils';

export const maxDuration = 30;

async function callOpenAI(prompt: string): Promise<BBAY3AIClusterDiscovery | null> {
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
              content: 'You are a Career Path Advisor helping BBA Year 3 students understand career clusters and job vs MBA decisions in India. Return ONLY valid JSON, no markdown, no explanations. Be factual, neutral, and avoid motivational language. Include realistic salary information for India.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2500,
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

async function callGemini(prompt: string): Promise<BBAY3AIClusterDiscovery | null> {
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
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2500,
          responseMimeType: 'application/json',
        }
      })
    });

    if (!response.ok) {
      logger.warn('Gemini failed', { error: response.statusText });
      return null;
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!content) return null;

    // Parse JSON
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

    // Validate and parse
    const discovery = parseAIDiscoveryResponse(JSON.stringify(parsed));
    if (discovery) {
      return filterAIDiscovery(discovery);
    }
  } catch (error) {
    logger.warn('Gemini error', { error: error instanceof Error ? error.message : String(error) });
  }

  return null;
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

  let clusterId: BBAY3ClusterId | null = null;
  let indices: any = null;
  let signals: any = null;
  let subjectInterests: any[] = [];
  let strengths: any[] = [];
  let fitScore: number = 0;
  let alignment: 'strong' | 'moderate' | 'exploratory' = 'exploratory';
  let blocked: boolean = false;
  let accessFriction: 'low' | 'medium' | 'high' = 'medium';

  try {
    const body = await request.json();
    clusterId = body.clusterId;
    indices = body.indices;
    signals = body.signals;
    subjectInterests = body.subjectInterests || [];
    strengths = body.strengths || [];
    fitScore = body.fitScore || 0;
    alignment = body.alignment || 'exploratory';
    blocked = body.blocked || false;
    accessFriction = body.accessFriction || 'medium';

    if (!clusterId || !indices || !signals) {
      return NextResponse.json(
        { error: 'Missing required fields: clusterId, indices, signals' },
        { status: 400 }
      );
    }

    if (!['corporate_management', 'sales_growth', 'marketing_brand_roles', 'operations_program_mgmt', 'startup_early_stage', 'consulting_advisory', 'safe_corporate'].includes(clusterId)) {
      return NextResponse.json(
        { error: 'Invalid clusterId' },
        { status: 400 }
      );
    }

    // TypeScript type narrowing - clusterId is guaranteed to be defined here
    const validClusterId: BBAY3ClusterId = clusterId;

    // Cache key includes endpoint, clusterId, and request parameters hash (24 hour TTL)
    const cacheKey = generateCacheKeyWithHash('ai:bba-y3:discover-cluster', validClusterId, indices, signals, subjectInterests, strengths, fitScore, alignment, blocked ? 'blocked' : 'not-blocked', accessFriction ? 'friction' : 'no-friction');
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Build context
        const context = buildBBAY3DiscoveryContext(
          validClusterId,
          indices,
          signals,
          subjectInterests,
          strengths,
          fitScore,
          alignment,
          blocked,
          accessFriction
        );

        // Generate prompt
        const prompt = generateBBAY3DiscoveryPrompt(context);

        // Try OpenAI first
        let discovery = await callOpenAI(prompt);
        
        // Fallback to Gemini
        if (!discovery) {
          discovery = await callGemini(prompt);
        }

        // Use fallback if AI fails
        return getDiscoveryOrFallback(validClusterId, discovery);
      },
      86400 // 24 hours TTL
    );

    return NextResponse.json(result, { status: 200 });

  } catch (error) {
    logger.error('[API] BBA Y3 AI Discovery error', error as Error);
    
    // Return fallback on error (only if we have a valid clusterId)
    if (clusterId && ['corporate_management', 'sales_growth', 'marketing_brand_roles', 'operations_program_mgmt', 'startup_early_stage', 'consulting_advisory', 'safe_corporate'].includes(clusterId)) {
      const validClusterId: BBAY3ClusterId = clusterId;
      const fallback = getDiscoveryOrFallback(validClusterId, null);
      return NextResponse.json(fallback, { status: 200 });
    }
    
    return NextResponse.json(
      { 
        error: 'Failed to generate AI discovery',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}


