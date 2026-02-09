/**
 * Test script for BPharm routes
 * Tests analytics and simulation routes for proper signal computation
 */

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// Test user ID (you can replace this with a real test user ID)
const TEST_USER_ID = '00000000-0000-0000-0000-000000000000'; // Replace with actual test user

async function testRoute(name, url, method = 'GET') {
  console.log(`\n🧪 Testing ${name}...`);
  console.log(`   URL: ${url}`);
  
  try {
    const response = await fetch(url, { method });
    const data = await response.json();
    
    if (response.ok) {
      console.log(`   ✅ Status: ${response.status}`);
      if (data.success) {
        console.log(`   ✅ Success: true`);
        if (data.data) {
          console.log(`   ✅ Data received`);
          if (data.data.ai) {
            console.log(`   ✅ AI Block: ${data.data.ai.status}`);
          }
        }
      } else {
        console.log(`   ⚠️  Success: false`);
        if (data.error) {
          console.log(`   ⚠️  Error: ${data.error}`);
        }
      }
      return { success: true, data };
    } else {
      console.log(`   ❌ Status: ${response.status}`);
      if (data.error) {
        console.log(`   ❌ Error: ${data.error}`);
      }
      return { success: false, error: data.error || 'Unknown error', status: response.status };
    }
  } catch (error) {
    console.log(`   ❌ Exception: ${error.message}`);
    return { success: false, error: error.message };
  }
}

async function runTests() {
  console.log('🚀 Starting BPharm Route Tests\n');
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`Test User ID: ${TEST_USER_ID}\n`);
  
  const results = {
    analytics: {},
    simulation: {},
  };
  
  // Test Analytics Routes
  console.log('='.repeat(60));
  console.log('ANALYTICS ROUTES');
  console.log('='.repeat(60));
  
  for (const year of [1, 2, 3, 4]) {
    const url = `${BASE_URL}/api/analytics/bpharm?user_id=${TEST_USER_ID}&academic_year=${year}`;
    results.analytics[`year${year}`] = await testRoute(
      `BPharm Analytics Year ${year}`,
      url
    );
  }
  
  // Test Simulation Routes
  console.log('\n' + '='.repeat(60));
  console.log('SIMULATION ROUTES');
  console.log('='.repeat(60));
  
  for (const year of [1, 2, 3, 4]) {
    const url = `${BASE_URL}/api/career-stimulation/bpharm-y${year}?user_id=${TEST_USER_ID}`;
    results.simulation[`year${year}`] = await testRoute(
      `BPharm Simulation Year ${year}`,
      url
    );
  }
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('SUMMARY');
  console.log('='.repeat(60));
  
  const analyticsSuccess = Object.values(results.analytics).filter(r => r.success).length;
  const analyticsTotal = Object.keys(results.analytics).length;
  const simulationSuccess = Object.values(results.simulation).filter(r => r.success).length;
  const simulationTotal = Object.keys(results.simulation).length;
  
  console.log(`\nAnalytics Routes: ${analyticsSuccess}/${analyticsTotal} passed`);
  console.log(`Simulation Routes: ${simulationSuccess}/${simulationTotal} passed`);
  
  // Check for common errors
  console.log('\n' + '='.repeat(60));
  console.log('ERROR ANALYSIS');
  console.log('='.repeat(60));
  
  const allResults = { ...results.analytics, ...results.simulation };
  const errors = Object.entries(allResults)
    .filter(([_, result]) => !result.success)
    .map(([name, result]) => ({ name, error: result.error, status: result.status }));
  
  if (errors.length > 0) {
    console.log(`\nFound ${errors.length} errors:\n`);
    errors.forEach(({ name, error, status }) => {
      console.log(`  ${name}:`);
      console.log(`    Status: ${status}`);
      console.log(`    Error: ${error}`);
    });
    
    // Check for signal-related errors
    const signalErrors = errors.filter(e => 
      e.error && (
        e.error.includes('No signals found') ||
        e.error.includes('No responses found') ||
        e.error.includes('signals')
      )
    );
    
    if (signalErrors.length > 0) {
      console.log(`\n⚠️  Signal-related errors: ${signalErrors.length}`);
      console.log('   This is expected if the test user has no responses.');
      console.log('   The routes should compute signals from responses when available.');
    }
  } else {
    console.log('\n✅ No errors found!');
  }
  
  return results;
}

// Run tests
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { runTests, testRoute };
