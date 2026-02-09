/**
 * Test script for NEET Possibility Layer API Route
 * Tests the actual /api/ai/discover-category endpoint
 * This requires the dev server to be running
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';

// Test context for first-time
const firstTimeContext = {
  preparation_profile: {
    endurance_band: 'stable',
    learning_alignment_band: 'developing',
    pressure_band: 'strained',
    execution_band: 'stable'
  },
  subject_engagement: {
    biology_topics: ['Human Physiology', 'Genetics & Inheritance'],
    chemistry_role: 'supporting',
    physics_role: 'neutral'
  },
  orientation: {
    human_facing_level: 3,
    system_facing_level: 1
  },
  financial_band: 'moderate',
  location_constraint: 'open',
  current_status: 'NEET 12th first-time',
  confidence_score: 0.75
};

// Test context for repeater
const repeaterContext = {
  preparation_profile: {
    endurance_band: 'strained',
    learning_alignment_band: 'developing',
    pressure_band: 'fragile',
    execution_band: 'developing'
  },
  subject_engagement: {
    biology_topics: ['Human Physiology'],
    chemistry_role: 'burden',
    physics_role: 'misaligned'
  },
  orientation: {
    human_facing_level: 2,
    system_facing_level: 2
  },
  financial_band: 'moderate',
  location_constraint: 'open',
  current_status: 'NEET repeater (second attempt)',
  confidence_score: 0.65
};

function makeRequest(context, categoryId) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      context,
      categoryId
    });

    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/ai/discover-category',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });
      
      res.on('end', () => {
        try {
          const result = JSON.parse(body);
          resolve({
            statusCode: res.statusCode,
            result
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            error: 'Invalid JSON response',
            rawBody: body
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.setTimeout(30000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.write(data);
    req.end();
  });
}

async function testCategory(context, categoryId, attemptType) {
  console.log(`\n📋 Testing API Route: ${categoryId} (${attemptType})`);
  console.log('-'.repeat(60));

  try {
    const startTime = Date.now();
    const response = await makeRequest(context, categoryId);
    const duration = Date.now() - startTime;

    if (response.statusCode === 200 && response.result.success) {
      const discovery = response.result.discovery;
      console.log(`  ✅ SUCCESS (${duration}ms)`);
      console.log(`     - Provider: ${response.result.provider || 'Unknown'}`);
      console.log(`     - Model: ${response.result.model || 'Unknown'}`);
      console.log(`     - Sections: ${Object.keys(discovery).length}`);
      
      // Validate structure
      const requiredFields = [
        'what_this_path_is',
        'who_usually_feels_comfortable',
        'what_it_typically_demands',
        'what_to_be_mindful_of',
        'how_it_can_evolve'
      ];

      let valid = true;
      for (const field of requiredFields) {
        if (!Array.isArray(discovery[field]) || discovery[field].length === 0) {
          console.log(`     ⚠️  Missing field: ${field}`);
          valid = false;
        }
      }

      if (valid) {
        console.log(`     - Items per section: ${Object.values(discovery).map(arr => arr.length).join(', ')}`);
      }

      return { success: true, response: response.result };
    } else {
      console.log(`  ❌ FAILED (${duration}ms)`);
      console.log(`     - Status: ${response.statusCode}`);
      console.log(`     - Error: ${response.result?.error || response.error || 'Unknown error'}`);
      if (response.rawBody) {
        console.log(`     - Response: ${response.rawBody.substring(0, 200)}...`);
      }
      return { success: false, error: response.result?.error || response.error };
    }
  } catch (error) {
    console.log(`  ❌ ERROR: ${error.message}`);
    if (error.code === 'ECONNREFUSED') {
      console.log(`     ⚠️  Make sure the dev server is running: npm run dev`);
    }
    return { success: false, error: error.message };
  }
}

async function runTests() {
  console.log('🧪 Testing NEET Possibility Layer API Route');
  console.log('='.repeat(60));
  console.log(`\n⚠️  NOTE: This requires the dev server to be running on ${BASE_URL}`);
  console.log('   Start it with: npm run dev\n');

  // Test if server is running
  try {
    await makeRequest({}, 'clinical_medicine');
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ ERROR: Dev server is not running!');
      console.log('\nPlease start the dev server first:');
      console.log('   cd mentark-analytics-app');
      console.log('   npm run dev');
      console.log('\nThen run this test again in a separate terminal.\n');
      process.exit(1);
    }
  }

  const results = {
    firstTime: {},
    repeater: {}
  };

  const testCategories = ['clinical_medicine', 'allied_health_clinical'];

  // Test FIRST-TIME flow
  console.log('\n' + '='.repeat(60));
  console.log('🧑‍🎓 TESTING FIRST-TIME FLOW (API Route)');
  console.log('='.repeat(60));

  for (const categoryId of testCategories) {
    const result = await testCategory(firstTimeContext, categoryId, 'first_time');
    results.firstTime[categoryId] = result;
    
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Test REPEATER flow
  console.log('\n' + '='.repeat(60));
  console.log('🔄 TESTING REPEATER FLOW (API Route)');
  console.log('='.repeat(60));

  for (const categoryId of testCategories) {
    const result = await testCategory(repeaterContext, categoryId, 'repeater');
    results.repeater[categoryId] = result;
    
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 API ROUTE TEST SUMMARY');
  console.log('='.repeat(60));

  const firstTimeSuccess = Object.values(results.firstTime).filter(r => r.success).length;
  const repeaterSuccess = Object.values(results.repeater).filter(r => r.success).length;

  console.log(`\n✅ First-Time Flow: ${firstTimeSuccess}/${Object.keys(results.firstTime).length} categories successful`);
  console.log(`✅ Repeater Flow: ${repeaterSuccess}/${Object.keys(results.repeater).length} categories successful`);

  if (firstTimeSuccess > 0 && repeaterSuccess > 0) {
    console.log('\n🎉 SUCCESS: API Route is working for both flows!');
    console.log('\n✅ Integration complete! You can now:');
    console.log('  1. Visit /neet/possibility/[attempt]/info');
    console.log('  2. Fill in user info');
    console.log('  3. Complete the questions');
    console.log('  4. On results page, expand any category to see AI-generated content');
    console.log('  5. The AI content will load dynamically via the API route\n');
  } else {
    console.log('\n⚠️  Some API tests failed. Check:');
    console.log('  - Dev server is running');
    console.log('  - API keys are set in .env.local');
    console.log('  - Network connectivity\n');
  }

  console.log('');
}

runTests().catch(error => {
  console.error('\n❌ Test failed:', error);
  process.exit(1);
});




