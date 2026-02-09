/**
 * Perplexity Sonar Models Test Endpoint
 * 
 * Tests all Perplexity Sonar models:
 * - sonar: Lightweight search model
 * - sonar-pro: Advanced search with grounding
 * - sonar-reasoning-pro: Reasoning with Chain of Thought
 * - sonar-deep-research: Comprehensive research model
 * 
 * Use Cases Tested:
 * 1. Quick factual queries (sonar)
 * 2. Complex queries with follow-ups (sonar-pro)
 * 3. Multi-step reasoning tasks (sonar-reasoning-pro)
 * 4. Comprehensive research reports (sonar-deep-research)
 */

import { NextRequest, NextResponse } from 'next/server';
import { AIGateway } from '@/lib/orchestration/aiGateway';

export const dynamic = 'force-dynamic';

interface PerplexityTestResult {
  model: string;
  category: 'search' | 'reasoning' | 'research';
  useCase: string;
  success: boolean;
  latency: number;
  contentLength: number;
  tokenUsage?: {
    input: number;
    output: number;
  };
  content?: string;
  error?: string;
  quality: {
    hasJson: boolean;
    hasCitations: boolean;
    hasStructuredOutput: boolean;
    responseQuality: 'excellent' | 'good' | 'fair' | 'poor';
  };
}

/**
 * Test prompts for different use cases
 */
const TEST_PROMPTS = {
  // Quick factual query (best for: sonar)
  quickFactual: `What are the current salary ranges for software engineers in India in 2025? Return ONLY valid JSON with this structure:
{
  "salary_ranges": {
    "entry_level": "range",
    "mid_level": "range",
    "senior_level": "range"
  },
  "sources": ["source1", "source2"]
}`,

  // Complex query with grounding (best for: sonar-pro)
  complexQuery: `Research the career progression path for a Computer Science Engineering graduate in India. Include:
1. Typical career paths (software engineer, data scientist, product manager)
2. Average time to reach each level
3. Required skills for each level
4. Current market trends in 2025

Return ONLY valid JSON with structured data.`,

  // Multi-step reasoning (best for: sonar-reasoning-pro)
  reasoningTask: `A student is in Year 3 of B.Tech Computer Science with:
- Strong problem-solving skills
- Moderate coding experience
- High interest in AI/ML
- Financial pressure: moderate
- Location preference: Bangalore

Analyze step-by-step:
1. What career paths align with these signals?
2. What are the trade-offs for each path?
3. What preparation is needed for each path?
4. What realistic timeline for each path?

Return ONLY valid JSON with reasoning steps.`,

  // Comprehensive research (best for: sonar-deep-research)
  deepResearch: `Conduct comprehensive research on the Indian tech job market in 2025. Include:
1. Current hiring trends
2. In-demand skills and technologies
3. Salary benchmarks by experience level
4. Industry growth projections
5. Regional variations (Bangalore, Hyderabad, Pune, etc.)
6. Remote work trends
7. Startup vs MNC comparison

Generate a detailed report in JSON format with citations.`,
};

/**
 * Test all Perplexity models
 * Only available in development mode
 */
export async function GET(request: NextRequest) {
  // Only allow in development
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Test routes are only available in development mode' },
      { status: 404 }
    );
  }

  const apiKey = process.env.PERPLEXITY_API_KEY;
  
  if (!apiKey) {
    return NextResponse.json({
      success: false,
      error: 'PERPLEXITY_API_KEY environment variable is not set',
      models: [],
    }, { status: 500 });
  }

  const models = [
    { name: 'sonar', category: 'search' as const, useCase: 'quickFactual' },
    { name: 'sonar-pro', category: 'search' as const, useCase: 'complexQuery' },
    { name: 'sonar-reasoning-pro', category: 'reasoning' as const, useCase: 'reasoningTask' },
    { name: 'sonar-deep-research', category: 'research' as const, useCase: 'deepResearch' },
  ];

  const results: PerplexityTestResult[] = [];
  const aiGateway = new AIGateway();

  for (const modelConfig of models) {
    const prompt = TEST_PROMPTS[modelConfig.useCase as keyof typeof TEST_PROMPTS];
    const startTime = Date.now();

    try {
      const response = await aiGateway.callAI({
        role: 'explanation',
        prompt,
        provider: 'perplexity',
        model: modelConfig.name,
        test_mode: true,
      } as any);

      const latency = Date.now() - startTime;
      const content = response.content || '';
      
      // Analyze response quality
      const hasJson = content.trim().startsWith('{') || content.includes('{');
      const hasCitations = content.includes('http') || content.includes('source') || content.includes('citation');
      const hasStructuredOutput = hasJson && content.length > 100;
      
      let responseQuality: 'excellent' | 'good' | 'fair' | 'poor' = 'poor';
      if (hasStructuredOutput && hasCitations && content.length > 500) {
        responseQuality = 'excellent';
      } else if (hasStructuredOutput && content.length > 300) {
        responseQuality = 'good';
      } else if (hasStructuredOutput) {
        responseQuality = 'fair';
      }

      results.push({
        model: modelConfig.name,
        category: modelConfig.category,
        useCase: modelConfig.useCase,
        success: response.success,
        latency,
        contentLength: content.length,
        tokenUsage: response.token_usage ? {
          input: response.token_usage.input_tokens || 0,
          output: response.token_usage.output_tokens || 0,
        } : undefined,
        content: response.success ? content.substring(0, 500) : undefined, // First 500 chars for preview
        error: response.success ? undefined : response.error,
        quality: {
          hasJson,
          hasCitations,
          hasStructuredOutput,
          responseQuality,
        },
      });
    } catch (error) {
      const latency = Date.now() - startTime;
      results.push({
        model: modelConfig.name,
        category: modelConfig.category,
        useCase: modelConfig.useCase,
        success: false,
        latency,
        contentLength: 0,
        error: error instanceof Error ? error.message : String(error),
        quality: {
          hasJson: false,
          hasCitations: false,
          hasStructuredOutput: false,
          responseQuality: 'poor',
        },
      });
    }
  }

  // Summary analysis
  const summary = {
    totalModels: models.length,
    successful: results.filter(r => r.success).length,
    failed: results.filter(r => !r.success).length,
    averageLatency: results.reduce((sum, r) => sum + r.latency, 0) / results.length,
    bestModel: results
      .filter(r => r.success)
      .sort((a, b) => {
        const scoreA = (a.quality.responseQuality === 'excellent' ? 4 : a.quality.responseQuality === 'good' ? 3 : a.quality.responseQuality === 'fair' ? 2 : 1) - (a.latency / 1000);
        const scoreB = (b.quality.responseQuality === 'excellent' ? 4 : b.quality.responseQuality === 'good' ? 3 : b.quality.responseQuality === 'fair' ? 2 : 1) - (b.latency / 1000);
        return scoreB - scoreA;
      })[0]?.model,
    recommendations: generateRecommendations(results),
  };

  return NextResponse.json({
    success: true,
    summary,
    results,
    recommendations: {
      forQuickQueries: 'sonar',
      forComplexQueries: 'sonar-pro',
      forReasoningTasks: 'sonar-reasoning-pro',
      forDeepResearch: 'sonar-deep-research',
    },
  });
}

/**
 * Generate recommendations based on test results
 */
function generateRecommendations(results: PerplexityTestResult[]): Record<string, string> {
  const recommendations: Record<string, string> = {};

  // Find best model for each category
  const searchModels = results.filter(r => r.category === 'search' && r.success);
  const reasoningModels = results.filter(r => r.category === 'reasoning' && r.success);
  const researchModels = results.filter(r => r.category === 'research' && r.success);

  if (searchModels.length > 0) {
    const bestSearch = searchModels.sort((a, b) => {
      const scoreA = (a.quality.responseQuality === 'excellent' ? 4 : a.quality.responseQuality === 'good' ? 3 : 2) - (a.latency / 2000);
      const scoreB = (b.quality.responseQuality === 'excellent' ? 4 : b.quality.responseQuality === 'good' ? 3 : 2) - (b.latency / 2000);
      return scoreB - scoreA;
    })[0];
    recommendations['Quick Factual Queries'] = bestSearch.model;
  }

  if (reasoningModels.length > 0) {
    const bestReasoning = reasoningModels.sort((a, b) => {
      const scoreA = (a.quality.responseQuality === 'excellent' ? 4 : a.quality.responseQuality === 'good' ? 3 : 2);
      const scoreB = (b.quality.responseQuality === 'excellent' ? 4 : b.quality.responseQuality === 'good' ? 3 : 2);
      return scoreB - scoreA;
    })[0];
    recommendations['Multi-Step Reasoning'] = bestReasoning.model;
  }

  if (researchModels.length > 0) {
    const bestResearch = researchModels.sort((a, b) => {
      const scoreA = (a.quality.responseQuality === 'excellent' ? 4 : a.quality.responseQuality === 'good' ? 3 : 2);
      const scoreB = (b.quality.responseQuality === 'excellent' ? 4 : b.quality.responseQuality === 'good' ? 3 : 2);
      return scoreB - scoreA;
    })[0];
    recommendations['Comprehensive Research'] = bestResearch.model;
  }

  return recommendations;
}
