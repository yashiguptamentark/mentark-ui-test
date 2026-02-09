import { NextRequest, NextResponse } from "next/server";
import { generateInsightsFromSignals } from "@/lib/utils/aiLanguageLayer";
import { FinalSignals } from "@/lib/types/signals";

/**
 * Create a representative sample of final signals for testing
 */
function createSampleSignals(examType: 'jee' | 'neet', hasConflicts: boolean = false): FinalSignals {
  return {
    signalBands: {
      academic: 75,
      cognitive: 68,
      mindset: 72,
      habits: 65,
      rank: 70,
    },
    conflictFlags: hasConflicts ? {
      hasConflicts: true as const,
      conflicts: [
        {
          type: 'academic_mindset_mismatch',
          description: 'High academic scores but low confidence',
          severity: 'medium' as const,
          affectedModules: ['academic', 'mindset'] as const,
        },
        {
          type: 'habits_cognitive_gap',
          description: 'Strong cognitive ability but weak study habits',
          severity: 'low' as const,
          affectedModules: ['habits', 'cognitive'] as const,
        },
      ],
    } : {
      hasConflicts: false as const,
      conflicts: [],
    },
    tagExtractions: [
      { tag: 'strong_math', count: 3, sourceQuestionIds: ['1', '5', '10'] },
      { tag: 'good_retention', count: 2, sourceQuestionIds: ['3', '8'] },
    ],
    userContext: {
      examType,
      timestamp: new Date().toISOString(),
    },
    calculationDetails: {
      version: '2.0',
      tagWeightsUsed: {},
      formula: 'base_50 + sum(tag_weight × count)',
      normalization: 'clamp(0, 100)',
    },
  };
}

export async function GET(req: NextRequest) {
  // Only allow in development
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Test routes are only available in development mode' },
      { status: 404 }
    );
  }

  try {
    const searchParams = req.nextUrl.searchParams;
    const examType = (searchParams.get('examType') || 'jee') as 'jee' | 'neet';
    const hasConflicts = searchParams.get('hasConflicts') === 'true';
    const testAll = searchParams.get('testAll') === 'true';

    if (testAll) {
      // Test all scenarios
      const testCases = [
        { name: 'JEE - No Conflicts', examType: 'jee' as const, hasConflicts: false },
        { name: 'JEE - With Conflicts', examType: 'jee' as const, hasConflicts: true },
        { name: 'NEET - No Conflicts', examType: 'neet' as const, hasConflicts: false },
        { name: 'NEET - With Conflicts', examType: 'neet' as const, hasConflicts: true },
      ];

      const results = [];

      for (const testCase of testCases) {
        try {
          const signals = createSampleSignals(testCase.examType, testCase.hasConflicts);
          const { insights, costTracking } = await generateInsightsFromSignals(signals);

          const openaiCost = costTracking.costBreakdown.find(c => c.provider === 'openai');
          const geminiCost = costTracking.costBreakdown.find(c => c.provider === 'gemini');
          const perplexityCost = costTracking.costBreakdown.find(c => c.provider === 'perplexity');

          results.push({
            testCase: testCase.name,
            success: true,
            openai: openaiCost ? {
              model: openaiCost.model,
              inputTokens: openaiCost.inputTokens,
              outputTokens: openaiCost.outputTokens,
              totalTokens: openaiCost.inputTokens + openaiCost.outputTokens,
              cost: openaiCost.totalCost,
            } : null,
            gemini: geminiCost ? {
              model: geminiCost.model,
              inputTokens: geminiCost.inputTokens,
              outputTokens: geminiCost.outputTokens,
              totalTokens: geminiCost.inputTokens + geminiCost.outputTokens,
              cost: geminiCost.totalCost,
            } : null,
            perplexity: perplexityCost ? {
              model: perplexityCost.model,
              inputTokens: perplexityCost.inputTokens,
              outputTokens: perplexityCost.outputTokens,
              totalTokens: perplexityCost.inputTokens + perplexityCost.outputTokens,
              cost: perplexityCost.totalCost,
            } : null,
            total: {
              totalTokens: costTracking.costBreakdown.reduce((sum, c) => sum + c.inputTokens + c.outputTokens, 0),
              totalCost: costTracking.totalCost,
              modelsUsed: costTracking.modelsUsed,
            },
          });

          // Small delay between tests
          await new Promise(resolve => setTimeout(resolve, 2000));
        } catch (error) {
          results.push({
            testCase: testCase.name,
            success: false,
            error: error instanceof Error ? error.message : String(error),
          });
        }
      }

      return NextResponse.json({
        success: true,
        results,
        summary: {
          averageTokens: results
            .filter(r => r.success)
            .reduce((sum, r) => sum + (r.total?.totalTokens || 0), 0) / results.filter(r => r.success).length,
          averageCost: results
            .filter(r => r.success)
            .reduce((sum, r) => sum + (r.total?.totalCost || 0), 0) / results.filter(r => r.success).length,
          minTokens: Math.min(...results.filter(r => r.success).map(r => r.total?.totalTokens || 0)),
          maxTokens: Math.max(...results.filter(r => r.success).map(r => r.total?.totalTokens || 0)),
          minCost: Math.min(...results.filter(r => r.success).map(r => r.total?.totalCost || 0)),
          maxCost: Math.max(...results.filter(r => r.success).map(r => r.total?.totalCost || 0)),
        },
      });
    } else {
      // Test single scenario
      const signals = createSampleSignals(examType, hasConflicts);
      const { insights, costTracking } = await generateInsightsFromSignals(signals);

      const openaiCost = costTracking.costBreakdown.find(c => c.provider === 'openai');
      const geminiCost = costTracking.costBreakdown.find(c => c.provider === 'gemini');
      const perplexityCost = costTracking.costBreakdown.find(c => c.provider === 'perplexity');

      return NextResponse.json({
        success: true,
        testCase: `${examType.toUpperCase()} - ${hasConflicts ? 'With Conflicts' : 'No Conflicts'}`,
        openai: openaiCost ? {
          model: openaiCost.model,
          inputTokens: openaiCost.inputTokens,
          outputTokens: openaiCost.outputTokens,
          totalTokens: openaiCost.inputTokens + openaiCost.outputTokens,
          cost: openaiCost.totalCost,
        } : null,
        gemini: geminiCost ? {
          model: geminiCost.model,
          inputTokens: geminiCost.inputTokens,
          outputTokens: geminiCost.outputTokens,
          totalTokens: geminiCost.inputTokens + geminiCost.outputTokens,
          cost: geminiCost.totalCost,
        } : null,
        perplexity: perplexityCost ? {
          model: perplexityCost.model,
          inputTokens: perplexityCost.inputTokens,
          outputTokens: perplexityCost.outputTokens,
          totalTokens: perplexityCost.inputTokens + perplexityCost.outputTokens,
          cost: perplexityCost.totalCost,
        } : null,
        total: {
          totalTokens: costTracking.costBreakdown.reduce((sum, c) => sum + c.inputTokens + c.outputTokens, 0),
          totalCost: costTracking.totalCost,
          modelsUsed: costTracking.modelsUsed,
        },
      });
    }
  } catch (error) {
    console.error('Token usage test error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}


