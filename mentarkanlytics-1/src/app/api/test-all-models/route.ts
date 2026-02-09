import { NextResponse } from 'next/server';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { selectAIModel, AITaskType } from '@/lib/ai/aiModelRouter';
import { logger } from '@/lib/utils/logger';

interface ModelTestResult {
  provider: string;
  model: string;
  taskType: AITaskType;
  success: boolean;
  error?: string;
  responseTime?: number;
  tokenUsage?: {
    input_tokens?: number;
    output_tokens?: number;
  };
}

interface ApiKeyStatus {
  keyName: string;
  present: boolean;
  provider: string;
}

/**
 * Test all API keys and models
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

  const startTime = Date.now();
  const results: {
    apiKeys: ApiKeyStatus[];
    models: ModelTestResult[];
    summary: {
      totalModels: number;
      successful: number;
      failed: number;
      totalTime: number;
    };
  } = {
    apiKeys: [],
    models: [],
    summary: {
      totalModels: 0,
      successful: 0,
      failed: 0,
      totalTime: 0,
    },
  };

  try {
    // 1. Check API Keys
    const openaiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;
    const perplexityKey = process.env.PERPLEXITY_API_KEY;

    results.apiKeys = [
      {
        keyName: 'OPENAI_API_KEY',
        present: !!openaiKey,
        provider: 'openai',
      },
      {
        keyName: 'GEMINI_API_KEY',
        present: !!geminiKey,
        provider: 'gemini',
      },
      {
        keyName: 'PERPLEXITY_API_KEY',
        present: !!perplexityKey,
        provider: 'perplexity',
      },
    ];

    // 2. Test all models based on task types
    const taskTypes = Object.values(AITaskType);
    const aiGateway = new AIGateway();

    for (const taskType of taskTypes) {
      const { provider, model } = selectAIModel(taskType);
      
      // Skip if API key is missing
      if (provider === 'openai' && !openaiKey) {
        results.models.push({
          provider,
          model,
          taskType,
          success: false,
          error: 'OPENAI_API_KEY not set',
        });
        continue;
      }
      
      if (provider === 'gemini' && !geminiKey) {
        results.models.push({
          provider,
          model,
          taskType,
          success: false,
          error: 'GEMINI_API_KEY not set',
        });
        continue;
      }
      
      if (provider === 'perplexity' && !perplexityKey) {
        results.models.push({
          provider,
          model,
          taskType,
          success: false,
          error: 'PERPLEXITY_API_KEY not set',
        });
        continue;
      }

      // Test the model
      const testStartTime = Date.now();
      try {
        const testPrompt = `Test prompt for ${taskType}. Return a simple JSON: {"status": "ok", "test": true}`;
        
        const response = await aiGateway.callAI({
          prompt: testPrompt,
          role: 'explanation',
          model_preference: provider,
          provider: provider,
          model: model,
          test_mode: true, // Disable fallbacks for testing
        });

        const testEndTime = Date.now();
        const responseTime = testEndTime - testStartTime;

        if (response.success) {
          results.models.push({
            provider,
            model,
            taskType,
            success: true,
            responseTime,
            tokenUsage: response.token_usage,
          });
        } else {
          results.models.push({
            provider,
            model,
            taskType,
            success: false,
            error: response.error || 'Unknown error',
            responseTime,
          });
        }
      } catch (error) {
        const testEndTime = Date.now();
        const responseTime = testEndTime - testStartTime;
        
        results.models.push({
          provider,
          model,
          taskType,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          responseTime,
        });
      }

      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    // 3. Test additional models directly (not in router)
    const additionalModels = [
      { provider: 'openai' as const, model: 'gpt-4o', taskType: 'CUSTOM' as AITaskType },
      { provider: 'openai' as const, model: 'gpt-4o-mini', taskType: 'CUSTOM' as AITaskType },
      { provider: 'gemini' as const, model: 'gemini-2.5-flash', taskType: 'CUSTOM' as AITaskType },
      { provider: 'gemini' as const, model: 'gemini-2.5-pro', taskType: 'CUSTOM' as AITaskType },
      { provider: 'gemini' as const, model: 'gemini-3-flash-preview', taskType: 'CUSTOM' as AITaskType },
      { provider: 'gemini' as const, model: 'gemini-3-pro-preview', taskType: 'CUSTOM' as AITaskType },
      { provider: 'perplexity' as const, model: 'sonar-pro', taskType: 'CUSTOM' as AITaskType },
      { provider: 'perplexity' as const, model: 'sonar-deep-research', taskType: 'CUSTOM' as AITaskType },
    ];

    for (const { provider, model, taskType } of additionalModels) {
      // Skip if API key is missing
      if (provider === 'openai' && !openaiKey) continue;
      if (provider === 'gemini' && !geminiKey) continue;
      if (provider === 'perplexity' && !perplexityKey) continue;

      const testStartTime = Date.now();
      try {
        const testPrompt = `Test prompt for ${model}. Return a simple JSON: {"status": "ok", "test": true}`;
        
        const response = await aiGateway.callAI({
          prompt: testPrompt,
          role: 'explanation',
          model_preference: provider,
          provider: provider,
          model: model,
          test_mode: true,
        });

        const testEndTime = Date.now();
        const responseTime = testEndTime - testStartTime;

        if (response.success) {
          results.models.push({
            provider,
            model,
            taskType,
            success: true,
            responseTime,
            tokenUsage: response.token_usage,
          });
        } else {
          results.models.push({
            provider,
            model,
            taskType,
            success: false,
            error: response.error || 'Unknown error',
            responseTime,
          });
        }
      } catch (error) {
        const testEndTime = Date.now();
        const responseTime = testEndTime - testStartTime;
        
        results.models.push({
          provider,
          model,
          taskType,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          responseTime,
        });
      }

      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    // 4. Calculate summary
    results.summary.totalModels = results.models.length;
    results.summary.successful = results.models.filter(m => m.success).length;
    results.summary.failed = results.models.filter(m => !m.success).length;
    results.summary.totalTime = Date.now() - startTime;

    // 5. Log results
    logger.info('[test-all-models] Test completed', {
      totalModels: results.summary.totalModels,
      successful: results.summary.successful,
      failed: results.summary.failed,
      totalTime: results.summary.totalTime,
    });

    return NextResponse.json(results, { status: 200 });
  } catch (error) {
    logger.error('[test-all-models] Test failed', error);
    return NextResponse.json(
      {
        error: 'Failed to test models',
        message: error instanceof Error ? error.message : 'Unknown error',
        results,
      },
      { status: 500 }
    );
  }
}
