/**
 * TEST AI TOKEN USAGE
 * 
 * This script makes actual API calls to measure exact token usage
 * for each use case (JEE, NEET, etc.)
 * 
 * Run: npx tsx scripts/test-ai-token-usage.ts
 */

import { generateInsightsFromSignals } from '../src/lib/utils/aiLanguageLayer';
import { FinalSignals } from '../src/lib/types/signals';

// Sample signal data for testing
const createSampleSignals = (examType: 'jee' | 'neet'): FinalSignals => ({
  signalBands: {
    academic: 75,
    cognitive: 68,
    mindset: 72,
    habits: 65,
    rank: 70,
  },
  conflictFlags: {
    hasConflicts: false,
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
});

const createSignalsWithConflicts = (examType: 'jee' | 'neet'): FinalSignals => ({
  signalBands: {
    academic: 75,
    cognitive: 68,
    mindset: 72,
    habits: 65,
    rank: 70,
  },
  conflictFlags: {
    hasConflicts: true,
    conflicts: [
      {
        type: 'academic_mindset_mismatch',
        description: 'High academic scores but low confidence',
        severity: 'medium',
      },
      {
        type: 'habits_cognitive_gap',
        description: 'Strong cognitive ability but weak study habits',
        severity: 'low',
      },
    ],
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
});

async function testTokenUsage() {
  console.log('='.repeat(80));
  console.log('AI TOKEN USAGE TEST - EXACT TOKEN COUNTS');
  console.log('='.repeat(80));
  console.log('');

  const testCases = [
    { name: 'JEE - No Conflicts', signals: createSampleSignals('jee') },
    { name: 'JEE - With Conflicts', signals: createSignalsWithConflicts('jee') },
    { name: 'NEET - No Conflicts', signals: createSampleSignals('neet') },
    { name: 'NEET - With Conflicts', signals: createSignalsWithConflicts('neet') },
  ];

  const results: Array<{
    testCase: string;
    openai: { tokens: number; cost: number; model: string } | null;
    gemini: { tokens: number; cost: number; model: string } | null;
    perplexity: { tokens: number; cost: number; model: string } | null;
    total: { tokens: number; cost: number };
  }> = [];

  for (const testCase of testCases) {
    console.log(`\n📊 Testing: ${testCase.name}`);
    console.log('-'.repeat(80));

    try {
      const startTime = Date.now();
      const { insights, costTracking } = await generateInsightsFromSignals(testCase.signals);
      const duration = Date.now() - startTime;

      console.log(`✅ Completed in ${duration}ms`);
      console.log(`💰 Total Cost: $${costTracking.totalCost.toFixed(6)}`);
      console.log(`📝 Models Used: ${costTracking.modelsUsed.join(', ')}`);

      // Extract individual costs
      const openaiCost = costTracking.costBreakdown.find(c => c.provider === 'openai');
      const geminiCost = costTracking.costBreakdown.find(c => c.provider === 'gemini');
      const perplexityCost = costTracking.costBreakdown.find(c => c.provider === 'perplexity');

      const openaiTokens = openaiCost ? openaiCost.inputTokens + openaiCost.outputTokens : 0;
      const geminiTokens = geminiCost ? geminiCost.inputTokens + geminiCost.outputTokens : 0;
      const perplexityTokens = perplexityCost ? perplexityCost.inputTokens + perplexityCost.outputTokens : 0;
      const totalTokens = openaiTokens + geminiTokens + perplexityTokens;

      console.log('\n📈 Token Breakdown:');
      if (openaiCost) {
        console.log(`  OpenAI (${openaiCost.model}):`);
        console.log(`    Input: ${openaiCost.inputTokens} tokens`);
        console.log(`    Output: ${openaiCost.outputTokens} tokens`);
        console.log(`    Total: ${openaiTokens} tokens`);
        console.log(`    Cost: $${openaiCost.totalCost.toFixed(6)}`);
      }
      if (geminiCost) {
        console.log(`  Gemini (${geminiCost.model}):`);
        console.log(`    Input: ${geminiCost.inputTokens} tokens`);
        console.log(`    Output: ${geminiCost.outputTokens} tokens`);
        console.log(`    Total: ${geminiTokens} tokens`);
        console.log(`    Cost: $${geminiCost.totalCost.toFixed(6)}`);
      }
      if (perplexityCost) {
        console.log(`  Perplexity (${perplexityCost.model}):`);
        console.log(`    Input: ${perplexityCost.inputTokens} tokens`);
        console.log(`    Output: ${perplexityCost.outputTokens} tokens`);
        console.log(`    Total: ${perplexityTokens} tokens`);
        console.log(`    Cost: $${perplexityCost.totalCost.toFixed(6)}`);
      }
      console.log(`\n  🎯 TOTAL: ${totalTokens} tokens = $${costTracking.totalCost.toFixed(6)}`);

      results.push({
        testCase: testCase.name,
        openai: openaiCost ? {
          tokens: openaiTokens,
          cost: openaiCost.totalCost,
          model: openaiCost.model,
        } : null,
        gemini: geminiCost ? {
          tokens: geminiTokens,
          cost: geminiCost.totalCost,
          model: geminiCost.model,
        } : null,
        perplexity: perplexityCost ? {
          tokens: perplexityTokens,
          cost: perplexityCost.totalCost,
          model: perplexityCost.model,
        } : null,
        total: {
          tokens: totalTokens,
          cost: costTracking.totalCost,
        },
      });

      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`❌ Error testing ${testCase.name}:`, error);
      results.push({
        testCase: testCase.name,
        openai: null,
        gemini: null,
        perplexity: null,
        total: { tokens: 0, cost: 0 },
      });
    }
  }

  // Summary Table
  console.log('\n\n');
  console.log('='.repeat(80));
  console.log('📊 SUMMARY TABLE - EXACT TOKEN COUNTS');
  console.log('='.repeat(80));
  console.log('');
  console.log('Test Case'.padEnd(30) + 'OpenAI Tokens'.padEnd(20) + 'Gemini Tokens'.padEnd(20) + 'Perplexity Tokens'.padEnd(20) + 'Total Tokens'.padEnd(15) + 'Total Cost');
  console.log('-'.repeat(120));

  for (const result of results) {
    const openaiStr = result.openai ? `${result.openai.tokens} (${result.openai.model})` : 'N/A';
    const geminiStr = result.gemini ? `${result.gemini.tokens} (${result.gemini.model})` : 'N/A';
    const perplexityStr = result.perplexity ? `${result.perplexity.tokens} (${result.perplexity.model})` : 'N/A';
    
    console.log(
      result.testCase.padEnd(30) +
      openaiStr.padEnd(20) +
      geminiStr.padEnd(20) +
      perplexityStr.padEnd(20) +
      result.total.tokens.toString().padEnd(15) +
      `$${result.total.cost.toFixed(6)}`
    );
  }

  console.log('\n');
  console.log('='.repeat(80));
  console.log('💰 COST SUMMARY');
  console.log('='.repeat(80));
  
  const avgTokens = results.reduce((sum, r) => sum + r.total.tokens, 0) / results.length;
  const avgCost = results.reduce((sum, r) => sum + r.total.cost, 0) / results.length;
  const minTokens = Math.min(...results.map(r => r.total.tokens));
  const maxTokens = Math.max(...results.map(r => r.total.tokens));
  const minCost = Math.min(...results.map(r => r.total.cost));
  const maxCost = Math.max(...results.map(r => r.total.cost));

  console.log(`Average Tokens per User: ${Math.round(avgTokens)}`);
  console.log(`Average Cost per User: $${avgCost.toFixed(6)}`);
  console.log(`Token Range: ${minTokens} - ${maxTokens} tokens`);
  console.log(`Cost Range: $${minCost.toFixed(6)} - $${maxCost.toFixed(6)}`);
  console.log('');

  // Per-provider averages
  const openaiResults = results.filter(r => r.openai).map(r => r.openai!);
  const geminiResults = results.filter(r => r.gemini).map(r => r.gemini!);
  const perplexityResults = results.filter(r => r.perplexity).map(r => r.perplexity!);

  if (openaiResults.length > 0) {
    const avgOpenAITokens = openaiResults.reduce((sum, r) => sum + r.tokens, 0) / openaiResults.length;
    const avgOpenAICost = openaiResults.reduce((sum, r) => sum + r.cost, 0) / openaiResults.length;
    console.log(`OpenAI Average: ${Math.round(avgOpenAITokens)} tokens = $${avgOpenAICost.toFixed(6)}`);
  }
  if (geminiResults.length > 0) {
    const avgGeminiTokens = geminiResults.reduce((sum, r) => sum + r.tokens, 0) / geminiResults.length;
    const avgGeminiCost = geminiResults.reduce((sum, r) => sum + r.cost, 0) / geminiResults.length;
    console.log(`Gemini Average: ${Math.round(avgGeminiTokens)} tokens = $${avgGeminiCost.toFixed(6)}`);
  }
  if (perplexityResults.length > 0) {
    const avgPerplexityTokens = perplexityResults.reduce((sum, r) => sum + r.tokens, 0) / perplexityResults.length;
    const avgPerplexityCost = perplexityResults.reduce((sum, r) => sum + r.cost, 0) / perplexityResults.length;
    console.log(`Perplexity Average: ${Math.round(avgPerplexityTokens)} tokens = $${avgPerplexityCost.toFixed(6)}`);
  }

  console.log('\n✅ Test Complete!');
}

// Run the test
testTokenUsage().catch(console.error);


