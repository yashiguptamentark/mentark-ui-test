/**
 * GET EXACT TOKEN COUNTS
 * 
 * This script directly calls the AI functions to get exact token counts
 * Run: node scripts/get-exact-token-counts.js
 * 
 * Note: Requires valid API keys in aiLanguageLayer.ts
 */

// Since we're in a Node.js environment, we need to use dynamic imports
// This script will be run with Node.js, so we need to handle the imports differently

async function getExactTokenCounts() {
  console.log('='.repeat(80));
  console.log('🔍 GETTING EXACT TOKEN COUNTS FOR EACH USE CASE');
  console.log('='.repeat(80));
  console.log('\n⚠️  Note: This requires the Next.js app to be running or API keys to be valid\n');

  const testCases = [
    { name: 'JEE - No Conflicts', examType: 'jee', hasConflicts: false },
    { name: 'JEE - With Conflicts', examType: 'jee', hasConflicts: true },
    { name: 'NEET - No Conflicts', examType: 'neet', hasConflicts: false },
    { name: 'NEET - With Conflicts', examType: 'neet', hasConflicts: true },
  ];

  console.log('📋 Test Cases:');
  testCases.forEach((tc, i) => {
    console.log(`   ${i + 1}. ${tc.name}`);
  });
  console.log('\n');

  // Try to call the API route if server is running
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  
  console.log(`🌐 Attempting to call API: ${baseUrl}/api/test-token-usage?testAll=true\n`);

  try {
    const response = await fetch(`${baseUrl}/api/test-token-usage?testAll=true`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    if (data.success) {
      console.log('✅ SUCCESS! Exact Token Counts Retrieved\n');
      console.log('='.repeat(80));
      console.log('📊 DETAILED RESULTS');
      console.log('='.repeat(80));

      data.results.forEach((result, index) => {
        if (result.success) {
          console.log(`\n${index + 1}. ${result.testCase}`);
          console.log('-'.repeat(80));

          if (result.openai) {
            console.log(`   🤖 OpenAI (${result.openai.model}):`);
            console.log(`      Input:  ${result.openai.inputTokens.toLocaleString()} tokens`);
            console.log(`      Output: ${result.openai.outputTokens.toLocaleString()} tokens`);
            console.log(`      Total:  ${result.openai.totalTokens.toLocaleString()} tokens`);
            console.log(`      Cost:   $${result.openai.cost.toFixed(6)}`);
          }

          if (result.gemini) {
            console.log(`   🤖 Gemini (${result.gemini.model}):`);
            console.log(`      Input:  ${result.gemini.inputTokens.toLocaleString()} tokens`);
            console.log(`      Output: ${result.gemini.outputTokens.toLocaleString()} tokens`);
            console.log(`      Total:  ${result.gemini.totalTokens.toLocaleString()} tokens`);
            console.log(`      Cost:   $${result.gemini.cost.toFixed(6)}`);
          }

          if (result.perplexity) {
            console.log(`   🤖 Perplexity (${result.perplexity.model}):`);
            console.log(`      Input:  ${result.perplexity.inputTokens.toLocaleString()} tokens`);
            console.log(`      Output: ${result.perplexity.outputTokens.toLocaleString()} tokens`);
            console.log(`      Total:  ${result.perplexity.totalTokens.toLocaleString()} tokens`);
            console.log(`      Cost:   $${result.perplexity.cost.toFixed(6)}`);
          }

          console.log(`\n   🎯 TOTAL:`);
          console.log(`      Tokens: ${result.total.totalTokens.toLocaleString()}`);
          console.log(`      Cost:   $${result.total.totalCost.toFixed(6)}`);
          console.log(`      Models: ${result.total.modelsUsed.join(', ')}`);
        } else {
          console.log(`\n${index + 1}. ${result.testCase} - ❌ FAILED: ${result.error}`);
        }
      });

      console.log('\n\n');
      console.log('='.repeat(80));
      console.log('📈 SUMMARY STATISTICS');
      console.log('='.repeat(80));
      console.log(`\n   Average Tokens per User: ${Math.round(data.summary.averageTokens).toLocaleString()}`);
      console.log(`   Average Cost per User:     $${data.summary.averageCost.toFixed(6)}`);
      console.log(`   Token Range:               ${data.summary.minTokens.toLocaleString()} - ${data.summary.maxTokens.toLocaleString()} tokens`);
      console.log(`   Cost Range:                $${data.summary.minCost.toFixed(6)} - $${data.summary.maxCost.toFixed(6)}`);

      // Create a table
      console.log('\n\n');
      console.log('='.repeat(80));
      console.log('📋 SUMMARY TABLE');
      console.log('='.repeat(80));
      console.log('');
      console.log('Test Case'.padEnd(30) + 'Total Tokens'.padEnd(15) + 'Total Cost');
      console.log('-'.repeat(60));

      data.results.forEach(result => {
        if (result.success) {
          console.log(
            result.testCase.padEnd(30) +
            result.total.totalTokens.toLocaleString().padEnd(15) +
            `$${result.total.totalCost.toFixed(6)}`
          );
        }
      });

      console.log('\n✅ Complete!');
    } else {
      console.error('❌ API returned error:', data.error);
    }
  } catch (error) {
    console.error('❌ Error calling API:', error.message);
    console.log('\n💡 To run this test:');
    console.log('   1. Start the Next.js dev server: npm run dev');
    console.log('   2. Run this script: node scripts/get-exact-token-counts.js');
    console.log('   3. Or visit: http://localhost:3000/api/test-token-usage?testAll=true');
  }
}

// Run the test
getExactTokenCounts().catch(console.error);


