/**
 * Test the /api/ai/generate-insights endpoint
 * This verifies that the server-side API route works correctly
 */

const TEST_SIGNALS = {
  signalBands: {
    academic: 75,
    cognitive: 80,
    mindset: 70,
    habits: 85,
    rank: 72
  },
  tagExtractions: [
    { tag: 'strong_foundation', count: 3, sourceQuestionIds: ['1', '2', '3'] }
  ],
  userContext: {
    examType: 'jee',
    timestamp: new Date().toISOString()
  },
  calculationDetails: {
    version: '1.0',
    tagWeightsUsed: {},
    formula: 'test',
    normalization: 'standard'
  },
  conflictFlags: {
    hasConflicts: false,
    conflicts: []
  }
};

async function testApiRoute(baseUrl = 'http://localhost:3000') {
  console.log('\n🧪 Testing /api/ai/generate-insights endpoint');
  console.log('='.repeat(60));
  console.log(`📍 Testing against: ${baseUrl}`);
  console.log('\n⏳ Sending request...\n');

  try {
    const startTime = Date.now();
    
    const response = await fetch(`${baseUrl}/api/ai/generate-insights`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        signals: TEST_SIGNALS
      }),
    });

    const duration = Date.now() - startTime;
    const data = await response.json();

    console.log(`⏱️  Response time: ${duration}ms`);
    console.log(`📊 Status: ${response.status} ${response.statusText}\n`);

    if (response.ok && data.success) {
      console.log('✅ API Route Working!');
      console.log('\n📝 Generated Insights:');
      
      if (data.insights) {
        console.log(`  - Academic Insights: ${data.insights.academicInsights ? '✓' : '✗'}`);
        console.log(`  - Cognitive Insights: ${data.insights.cognitiveInsights ? '✓' : '✗'}`);
        console.log(`  - Mindset Insights: ${data.insights.mindsetInsights ? '✓' : '✗'}`);
        console.log(`  - Habit Insights: ${data.insights.habitInsights ? '✓' : '✗'}`);
        console.log(`  - Improvement Roadmap: ${data.insights.improvementRoadmap ? '✓' : '✗'}`);
      }
      
      return { success: true, duration, data };
    } else {
      console.log('❌ API Route Failed!');
      console.log(`   Error: ${data.error || 'Unknown error'}`);
      if (data.message) {
        console.log(`   Message: ${data.message}`);
      }
      return { success: false, error: data.error || data.message, status: response.status };
    }

  } catch (error) {
    console.log('❌ Request Failed!');
    console.log(`   Error: ${error.message}`);
    
    if (error.message.includes('ECONNREFUSED') || error.message.includes('fetch failed')) {
      console.log('\n💡 Tip: Make sure your development server is running:');
      console.log('   npm run dev');
    }
    
    return { success: false, error: error.message };
  }
}

// Main execution
async function main() {
  // Try localhost first, then check for Vercel URL
  const baseUrl = process.env.VERCEL_URL 
    ? `https://${process.env.VERCEL_URL}`
    : process.argv[2] || 'http://localhost:3000';

  const result = await testApiRoute(baseUrl);
  
  console.log('\n' + '='.repeat(60));
  
  if (result.success) {
    console.log('✅ All tests passed!');
    process.exit(0);
  } else {
    console.log('❌ Tests failed!');
    process.exit(1);
  }
}

main().catch(error => {
  console.error('\n❌ Fatal error:', error);
  process.exit(1);
});




