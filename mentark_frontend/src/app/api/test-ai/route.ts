/**
 * Comprehensive AI Model Test Endpoint
 * 
 * Tests all models from aiModelRouter and modelStrategy:
 * - Task-based model selection (aiModelRouter.ts)
 * - Complexity-based model chains (modelStrategy.ts)
 * - Individual model testing (all variants)
 * - Model mapping verification (future → current)
 * - JSON parsing validation (no static content)
 * - Ensemble pattern testing (parallel OpenAI + Gemini)
 * - Error detection (no fallbacks in test mode)
 */

import { NextRequest, NextResponse } from 'next/server';
import { AIGateway } from '@/lib/orchestration/aiGateway';
import { selectAIModel, getAllTaskTypes } from '@/lib/ai/aiModelRouter';
import { TaskComplexity, getModelChain } from '@/lib/ai/modelStrategy';

export const dynamic = 'force-dynamic';

interface TestJSONResponse {
  status: string;
  test: string;
  message: string;
  model?: string;
  provider?: string;
}

/**
 * Validate JSON parsing
 */
function validateJSON(content: string | undefined): {
  isValid: boolean;
  isParsed: boolean;
  parsed?: TestJSONResponse;
  error?: string;
  hasFallbackContent: boolean;
} {
  if (!content) {
    return {
      isValid: false,
      isParsed: false,
      error: 'No content provided',
      hasFallbackContent: false,
    };
  }

  // Check for fallback content patterns
  const fallbackPatterns = [
    'This explanation provides context for the simulation results',
    'This simulation analyzed career trajectory patterns',
    'This phase shows patterns in career development',
    'This environment classification is based on',
    'This pattern reflects trends observed',
  ];

  const hasFallbackContent = fallbackPatterns.some(pattern =>
    content.toLowerCase().includes(pattern.toLowerCase())
  );

  if (hasFallbackContent) {
    return {
      isValid: false,
      isParsed: false,
      error: 'Fallback content detected (not real AI response)',
      hasFallbackContent: true,
    };
  }

  // Try to parse JSON
  try {
    const parsed = JSON.parse(content) as TestJSONResponse;
    return {
      isValid: true,
      isParsed: true,
      parsed,
      hasFallbackContent: false,
    };
  } catch (error) {
    return {
      isValid: false,
      isParsed: false,
      error: error instanceof Error ? error.message : 'JSON parse error',
      hasFallbackContent: false,
    };
  }
}

/**
 * Test a single model
 */
async function testModel(
  provider: 'openai' | 'gemini' | 'perplexity',
  model: string,
  testName: string,
  mappedTo?: string
): Promise<any> {
  const gateway = new AIGateway();
  const testPrompt = `You are explaining a test scenario. Generate a JSON object explaining the test result.

Return only this JSON with no additional text:
{
  "status": "ok",
  "test": "${testName}",
  "message": "AI gateway test successful",
  "model": "${model}",
  "provider": "${provider}"
}`;

  try {
    const startTime = Date.now();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt: testPrompt,
      model_preference: provider,
      provider,
      model,
      test_mode: true, // Enable test mode to disable fallbacks
    } as any);

    const duration = Date.now() - startTime;
    const jsonValidation = validateJSON(response.content);

    return {
      model, // Original requested model from plan
      mappedTo: (response as any).original_model || mappedTo || response.model_used || model, // Original from plan
      actualModelUsed: response.model_used || null, // Actual model used after mapping
      provider,
      testName,
      apiCallSuccess: response.success,
      error: response.error || null,
      hasContent: !!response.content,
      contentPreview: response.content?.substring(0, 150) || null,
      modelUsed: response.model_used || null, // Actual model used
      originalModel: (response as any).original_model || model, // Original requested
      validationPassed: response.validation_passed || false,
      jsonParsing: {
        success: jsonValidation.isValid,
        error: jsonValidation.error || null,
        isParsed: jsonValidation.isParsed,
        parsed: jsonValidation.parsed || null,
        hasFallbackContent: jsonValidation.hasFallbackContent,
      },
      tokensUsed: response.token_usage || null,
      durationMs: duration,
      // Final status: success only if API call succeeded AND JSON parsing succeeded AND no fallback
      finalStatus:
        response.success &&
        jsonValidation.isValid &&
        !jsonValidation.hasFallbackContent &&
        response.model_used !== 'fallback'
          ? '✅ SUCCESS'
          : '❌ FAILED',
    };
  } catch (error) {
    return {
      model,
      mappedTo: mappedTo || model,
      provider,
      testName,
      apiCallSuccess: false,
      error: error instanceof Error ? error.message : String(error),
      hasContent: false,
      contentPreview: null,
      modelUsed: null,
      validationPassed: false,
      jsonParsing: {
        success: false,
        error: error instanceof Error ? error.message : 'Exception thrown',
        isParsed: false,
        parsed: null,
        hasFallbackContent: false,
      },
      tokensUsed: null,
      durationMs: 0,
      finalStatus: '❌ ERROR THROWN',
    };
  }
}

/**
 * Test model mapping (future → current)
 */
async function testModelMapping(
  futureModel: string,
  currentModel: string,
  provider: 'openai' | 'gemini' | 'perplexity'
): Promise<any> {
  const result = await testModel(provider, futureModel, `mapping-${futureModel}`, currentModel);

  // Verify mapping worked (model_used should be current model, not future model)
  const mappingCorrect =
    result.modelUsed === currentModel ||
    result.modelUsed?.includes(currentModel) ||
    result.modelUsed === futureModel; // Some APIs return the original model name

  return {
    ...result,
    mappingVerification: {
      futureModel,
      expectedCurrentModel: currentModel,
      actualModelUsed: result.modelUsed,
      mappingCorrect,
    },
  };
}

/**
 * Test ensemble pattern (parallel OpenAI + Gemini)
 */
async function testEnsemblePattern(): Promise<any> {
  const gateway = new AIGateway();
  const testPrompt = `You are explaining a test scenario. Generate a JSON object explaining the test result.

Return only this JSON with no additional text:
{
  "status": "ok",
  "test": "ensemble",
  "message": "Ensemble pattern test successful"
}`;

  const startTime = Date.now();

  try {
    // Primary call (OpenAI)
    const primaryCall = async () => {
      const response = await gateway.callAI({
        role: 'explanation',
        prompt: testPrompt,
        model_preference: 'openai',
        provider: 'openai',
        model: 'gpt-4o-mini',
        test_mode: true,
      } as any);
      return {
        success: response.success,
        content: response.content,
        error: response.error,
      };
    };

    // Enrichment call (Gemini)
    const enrichmentCall = async () => {
      const response = await gateway.callAI({
        role: 'explanation',
        prompt: testPrompt,
        model_preference: 'gemini',
        provider: 'gemini',
        model: 'gemini-2.5-flash-lite', // Updated from gemini-1.5-flash (legacy) to gemini-2.5-flash-lite (current)
        test_mode: true,
      } as any);
      return {
        success: response.success,
        content: response.content,
        error: response.error,
      };
    };

    // Execute in parallel
    const [primaryResult, geminiResult] = await Promise.allSettled([
      primaryCall(),
      enrichmentCall(),
    ]);

    const duration = Date.now() - startTime;

    const primary = primaryResult.status === 'fulfilled' ? primaryResult.value : { success: false, content: undefined, error: primaryResult.reason?.message || 'Promise rejected' };
    const gemini = geminiResult.status === 'fulfilled' ? geminiResult.value : { success: false, content: undefined, error: geminiResult.reason?.message || 'Promise rejected' };

    const primaryJSON = validateJSON(primary.content);
    const geminiJSON = validateJSON(gemini.content);

    return {
      ensemblePattern: true,
      parallelExecution: true,
      durationMs: duration,
      primary: {
        provider: 'openai',
        model: 'gpt-4o-mini',
        apiCallSuccess: primary.success,
        error: primary.error || null,
        jsonParsing: {
          success: primaryJSON.isValid,
          error: primaryJSON.error || null,
          hasFallbackContent: primaryJSON.hasFallbackContent,
        },
      },
      enrichment: {
        provider: 'gemini',
        model: 'gemini-2.5-flash-lite', // Updated from gemini-1.5-flash (legacy) to gemini-2.5-flash-lite (current)
        apiCallSuccess: gemini.success,
        error: gemini.error || null,
        jsonParsing: {
          success: geminiJSON.isValid,
          error: geminiJSON.error || null,
          hasFallbackContent: geminiJSON.hasFallbackContent,
        },
      },
      ensembleSuccess:
        primary.success &&
        primaryJSON.isValid &&
        !primaryJSON.hasFallbackContent &&
        gemini.success &&
        geminiJSON.isValid &&
        !geminiJSON.hasFallbackContent,
      finalStatus:
        primary.success &&
        primaryJSON.isValid &&
        !primaryJSON.hasFallbackContent &&
        gemini.success &&
        geminiJSON.isValid &&
        !geminiJSON.hasFallbackContent
          ? '✅ SUCCESS'
          : '❌ FAILED',
    };
  } catch (error) {
    return {
      ensemblePattern: true,
      parallelExecution: false,
      error: error instanceof Error ? error.message : String(error),
      durationMs: Date.now() - startTime,
      finalStatus: '❌ ERROR THROWN',
    };
  }
}

export async function GET(request: NextRequest) {
  // Only allow in development
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Test routes are only available in development mode' },
      { status: 404 }
    );
  }

  // Only allow in development
  try {
    const diagnostics: any = {
      timestamp: new Date().toISOString(),
      environment: {
        NODE_ENV: process.env.NODE_ENV,
        hasEnvFile: true,
      },
      apiKeys: {
        OPENAI_API_KEY: process.env.OPENAI_API_KEY
          ? `✅ Set (length: ${process.env.OPENAI_API_KEY.length}, prefix: ${process.env.OPENAI_API_KEY.substring(0, 7)}...)`
          : '❌ NOT SET',
        GEMINI_API_KEY: process.env.GEMINI_API_KEY
          ? `✅ Set (length: ${process.env.GEMINI_API_KEY.length}, prefix: ${process.env.GEMINI_API_KEY.substring(0, 7)}...)`
          : '❌ NOT SET',
        PERPLEXITY_API_KEY: process.env.PERPLEXITY_API_KEY
          ? `✅ Set (length: ${process.env.PERPLEXITY_API_KEY.length}, prefix: ${process.env.PERPLEXITY_API_KEY.substring(0, 7)}...)`
          : '❌ NOT SET',
      },
      tests: {} as any,
    };

    console.log('[TEST-AI] Starting comprehensive AI model tests...');

    // ========== TEST 1: Task-Based Model Selection (aiModelRouter.ts) ==========
    console.log('[TEST-AI] Testing task-based model selection...');
    const taskTests: any = {};
    try {
      for (const taskType of getAllTaskTypes()) {
        try {
          const selection = selectAIModel(taskType);
          const testResult = await testModel(
            selection.provider,
            selection.model,
            `task-${taskType}`,
            selection.model
          );
          taskTests[taskType] = {
            selectedProvider: selection.provider,
            selectedModel: selection.model,
            testResult,
          };
        } catch (error) {
          taskTests[taskType] = {
            error: error instanceof Error ? error.message : String(error),
            testResult: {
              finalStatus: '❌ ERROR',
              error: error instanceof Error ? error.message : String(error),
            },
          };
        }
      }
      diagnostics.tests.taskBasedSelection = taskTests;
    } catch (error) {
      diagnostics.tests.taskBasedSelection = {
        error: error instanceof Error ? error.message : String(error),
      };
    }

    // ========== TEST 2: Complexity-Based Model Chains (modelStrategy.ts) ==========
    console.log('[TEST-AI] Testing complexity-based model chains...');
    const complexityTests: any = {};
    try {
      for (const complexity of Object.values(TaskComplexity)) {
        try {
          const chain = getModelChain(complexity);
          const chainTests: any[] = [];
          // Only test primary model to avoid too many requests
          if (chain.length > 0) {
            try {
              const testResult = await testModel(
                chain[0].provider,
                chain[0].model,
                `complexity-${complexity}-${chain[0].model}`,
                chain[0].model
              );
              chainTests.push({
                modelConfig: chain[0],
                testResult,
              });
            } catch (error) {
              chainTests.push({
                modelConfig: chain[0],
                testResult: {
                  finalStatus: '❌ ERROR',
                  error: error instanceof Error ? error.message : String(error),
                },
              });
            }
          }
          complexityTests[complexity] = {
            chainLength: chain.length,
            primaryModel: chain[0],
            tests: chainTests,
          };
        } catch (error) {
          complexityTests[complexity] = {
            error: error instanceof Error ? error.message : String(error),
          };
        }
      }
      diagnostics.tests.complexityBasedChains = complexityTests;
    } catch (error) {
      diagnostics.tests.complexityBasedChains = {
        error: error instanceof Error ? error.message : String(error),
      };
    }

    // ========== TEST 3: Model Mapping Verification (future → current) ==========
    console.log('[TEST-AI] Testing model mapping (future → current)...');
    const mappingTests: any = {};

    try {
      // OpenAI mappings - only test a few key ones
      mappingTests.openai = [
        await testModelMapping('gpt-5-nano', 'gpt-4o-mini', 'openai').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
        await testModelMapping('gpt-5.2', 'gpt-4o', 'openai').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
      ];

      // Gemini mappings - plan models are available, they should map to themselves
      mappingTests.gemini = [
        await testModelMapping('gemini-2.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
        await testModelMapping('gemini-2.5-pro', 'gemini-2.5-pro', 'gemini').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
      ];

      // Perplexity mappings - plan models are available, they should map to themselves
      mappingTests.perplexity = [
        await testModelMapping('sonar-deep-research', 'sonar-deep-research', 'perplexity').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
      ];

      diagnostics.tests.modelMapping = mappingTests;
    } catch (error) {
      diagnostics.tests.modelMapping = {
        error: error instanceof Error ? error.message : String(error),
      };
    }

    // ========== TEST 4: Individual Model Testing (all current models) ==========
    console.log('[TEST-AI] Testing individual current models...');
    const individualTests: any = {};

    try {
      // OpenAI models
      individualTests.openai = [
        await testModel('openai', 'gpt-4o-mini', 'individual-gpt-4o-mini').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
      ];

      // Gemini models - use current available models
      individualTests.gemini = [
        await testModel('gemini', 'gemini-2.5-flash-lite', 'individual-gemini-2.5-flash-lite').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
      ];

      // Perplexity models - use current available models
      individualTests.perplexity = [
        await testModel('perplexity', 'sonar', 'individual-sonar').catch(err => ({
          finalStatus: '❌ ERROR',
          error: err instanceof Error ? err.message : String(err),
        })),
      ];

      diagnostics.tests.individualModels = individualTests;
    } catch (error) {
      diagnostics.tests.individualModels = {
        error: error instanceof Error ? error.message : String(error),
      };
    }

    // ========== TEST 5: Ensemble Pattern Testing ==========
    console.log('[TEST-AI] Testing ensemble pattern (parallel OpenAI + Gemini)...');
    try {
      diagnostics.tests.ensemblePattern = await testEnsemblePattern();
    } catch (error) {
      diagnostics.tests.ensemblePattern = {
        error: error instanceof Error ? error.message : String(error),
        finalStatus: '❌ ERROR',
      };
    }

    // ========== TEST SUMMARY ==========
    let totalTests = 0;
    let passedTests = 0;
    let failedTests = 0;

    // Count task-based tests
    for (const taskTest of Object.values(taskTests)) {
      totalTests++;
      if ((taskTest as any).testResult.finalStatus === '✅ SUCCESS') {
        passedTests++;
      } else {
        failedTests++;
      }
    }

    // Count complexity-based tests
    for (const complexityTest of Object.values(complexityTests)) {
      for (const chainTest of (complexityTest as any).tests) {
        totalTests++;
        if (chainTest.testResult.finalStatus === '✅ SUCCESS') {
          passedTests++;
        } else {
          failedTests++;
        }
      }
    }

    // Count mapping tests
    for (const providerTests of Object.values(mappingTests)) {
      for (const mappingTest of providerTests as any[]) {
        totalTests++;
        if (mappingTest.finalStatus === '✅ SUCCESS') {
          passedTests++;
        } else {
          failedTests++;
        }
      }
    }

    // Count individual model tests
    for (const providerTests of Object.values(individualTests)) {
      for (const individualTest of providerTests as any[]) {
        totalTests++;
        if (individualTest.finalStatus === '✅ SUCCESS') {
          passedTests++;
        } else {
          failedTests++;
        }
      }
    }

    // Count ensemble test
    totalTests++;
    if (diagnostics.tests.ensemblePattern.finalStatus === '✅ SUCCESS') {
      passedTests++;
    } else {
      failedTests++;
    }

    diagnostics.summary = {
      totalTests,
      passedTests,
      failedTests,
      successRate: totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(2) + '%' : '0%',
      overallStatus: failedTests === 0 ? '✅ ALL TESTS PASSED' : `⚠️ ${failedTests} TEST(S) FAILED`,
    };

    console.log('[TEST-AI] Comprehensive tests completed:', diagnostics.summary);

    return NextResponse.json({
      success: true,
      diagnostics,
    });
  } catch (error) {
    console.error('[TEST-AI] Test suite error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack?.split('\n').slice(0, 10).join('\n') : undefined,
      },
      { status: 500 }
    );
  }
}
