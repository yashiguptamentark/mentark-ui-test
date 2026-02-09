/**
 * Test Commerce AI Flow
 * 
 * Simulates the full user journey:
 * 1. Complete B.Com Year-3 questions
 * 2. Submit responses
 * 3. Fetch Commerce analytics with AI descriptions
 * 4. Verify AI descriptions are present
 */

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';

async function testCommerceAIFlow() {
  console.log('🧪 Testing Commerce AI Flow...\n');
  
  // Step 1: Generate a test user ID
  const userId = `test-${Date.now()}`;
  console.log(`✅ Generated test user ID: ${userId}\n`);
  
  // Step 2: Simulate user responses (40 B.Com Year-3 questions)
  // For testing, we'll use a sample response pattern
  const sampleResponses = {};
  for (let i = 1; i <= 40; i++) {
    // Simulate responses - in real flow, these come from the questions page
    sampleResponses[`BCOM_Y3_Q${i}`] = `BCOM_Y3_Q${i}_A`; // Option A for all questions
  }
  
  console.log(`✅ Simulated ${Object.keys(sampleResponses).length} question responses\n`);
  
  // Step 3: Submit responses (this would normally happen via the questions page)
  // For now, we'll directly test the analytics API
  console.log('📊 Testing Commerce Analytics API with AI descriptions...\n');
  
  try {
    const analyticsUrl = `${BASE_URL}/api/analytics/commerce?user_id=${userId}&academic_year=3`;
    console.log(`🔗 Calling: ${analyticsUrl}\n`);
    
    const response = await fetch(analyticsUrl);
    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ API Error:', data);
      console.error('\n📋 Error Details:');
      console.error(`   Status: ${response.status}`);
      console.error(`   Error: ${data.error || 'Unknown error'}`);
      console.error(`   Details: ${data.details || 'No details'}`);
      if (data.suggestion) {
        console.error(`   Suggestion: ${data.suggestion}`);
      }
      return;
    }
    
    if (!data.success) {
      console.error('❌ API returned success: false');
      console.error('   Error:', data.error);
      return;
    }
    
    console.log('✅ Analytics API call successful!\n');
    
    // Step 4: Verify AI descriptions
    const analytics = data.data;
    const aiDescriptions = analytics.aiDescriptions;
    
    if (!aiDescriptions) {
      console.error('❌ AI descriptions missing from response');
      return;
    }
    
    console.log('📝 Verifying AI Descriptions...\n');
    
    // Check each section
    const checks = [
      {
        name: 'Transition Readiness',
        data: aiDescriptions.transitionReadiness,
        required: ['summary', 'explanation'],
      },
      {
        name: 'Career Clusters',
        data: aiDescriptions.careerClusters,
        required: ['cluster_id', 'enhanced_description', 'typical_roles'],
        isArray: true,
      },
      {
        name: 'Specialisation Readiness',
        data: aiDescriptions.specialisationReadiness,
        required: ['explanation', 'context'],
      },
      {
        name: 'Masters vs Job',
        data: aiDescriptions.mastersVsJob,
        required: ['explanation', 'context'],
      },
      {
        name: 'Geographic Leverage',
        data: aiDescriptions.geographicLeverage,
        required: ['explanation', 'city_examples'],
      },
      {
        name: 'Primary Risk',
        data: aiDescriptions.primaryRisk,
        required: ['explanation', 'mitigation_context'],
      },
    ];
    
    let allPassed = true;
    
    for (const check of checks) {
      if (check.isArray) {
        if (!Array.isArray(check.data) || check.data.length === 0) {
          console.error(`❌ ${check.name}: Missing or empty array`);
          allPassed = false;
          continue;
        }
        
        for (const item of check.data) {
          const missing = check.required.filter(field => !item[field]);
          if (missing.length > 0) {
            console.error(`❌ ${check.name}: Missing fields: ${missing.join(', ')}`);
            allPassed = false;
          } else {
            console.log(`✅ ${check.name}: Valid (${check.data.length} items)`);
            // Show sample
            if (item.enhanced_description) {
              console.log(`   Sample: ${item.enhanced_description.substring(0, 80)}...`);
            }
          }
        }
      } else {
        const missing = check.required.filter(field => !check.data[field]);
        if (missing.length > 0) {
          console.error(`❌ ${check.name}: Missing fields: ${missing.join(', ')}`);
          allPassed = false;
        } else {
          console.log(`✅ ${check.name}: Valid`);
          // Show sample
          const sampleField = check.required[0];
          if (check.data[sampleField]) {
            console.log(`   Sample: ${check.data[sampleField].substring(0, 80)}...`);
          }
        }
      }
    }
    
    // Check resource searches (optional)
    if (aiDescriptions.resourceSearches) {
      console.log(`\n✅ Resource Searches: Available`);
      if (aiDescriptions.resourceSearches.career_clusters) {
        console.log(`   Clusters with resources: ${aiDescriptions.resourceSearches.career_clusters.length}`);
      }
    } else {
      console.log(`\n⚠️  Resource Searches: Not available (optional)`);
    }
    
    console.log('\n' + '='.repeat(60));
    if (allPassed) {
      console.log('✅ ALL CHECKS PASSED - AI descriptions are working!');
    } else {
      console.log('❌ SOME CHECKS FAILED - Review errors above');
    }
    console.log('='.repeat(60) + '\n');
    
    // Show metadata
    console.log('📊 Analytics Metadata:');
    console.log(`   Generated at: ${analytics.metadata?.generatedAt || 'N/A'}`);
    console.log(`   AI Enabled: ${analytics.metadata?.aiEnabled ? 'Yes' : 'No'}`);
    console.log(`   Execution time: ${data.metadata?.executionTimeMs || 'N/A'}ms\n`);
    
  } catch (error) {
    console.error('❌ Test failed with error:', error);
    console.error('\n📋 Error Details:');
    console.error(`   Message: ${error.message}`);
    if (error.stack) {
      console.error(`   Stack: ${error.stack.split('\n')[1]}`);
    }
  }
}

// Run test
testCommerceAIFlow();


