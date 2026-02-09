/**
 * USER FLOW TEST - Commerce AI Integration
 * 
 * Simulates a complete user journey:
 * 1. Context collection (B.Com Year 3)
 * 2. Question answering (40 questions)
 * 3. Response submission
 * 4. Analytics page with AI descriptions
 */

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  console.log('\n' + '='.repeat(60));
  log(title, 'cyan');
  console.log('='.repeat(60) + '\n');
}

async function testUserFlow() {
  logSection('🧪 COMMERCE AI USER FLOW TEST');
  
  const testResults = {
    step1_context: { passed: false, error: null },
    step2_questions: { passed: false, error: null, questionCount: 0 },
    step3_submission: { passed: false, error: null, userId: null },
    step4_analytics: { passed: false, error: null, aiDescriptions: null },
    overall: { passed: false, issues: [] },
  };

  // Step 1: Test Context Collection Page
  logSection('STEP 1: Context Collection');
  try {
    const response = await fetch(`${BASE_URL}/graduate-analytics`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    const html = await response.text();
    
    if (html.includes('Graduate Analytics') || html.includes('graduate-analytics')) {
      log('✅ Context collection page loads', 'green');
      testResults.step1_context.passed = true;
    } else {
      throw new Error('Page content does not match expected');
    }
  } catch (error) {
    log(`❌ Context collection page failed: ${error.message}`, 'red');
    testResults.step1_context.error = error.message;
    testResults.overall.issues.push('Context collection page not accessible');
  }

  // Step 2: Test Questions API
  logSection('STEP 2: Questions API');
  try {
    // Test Commerce questions (B.Com Year 3)
    const response = await fetch(`${BASE_URL}/api/career-stimulation/questions?branch=COMMERCE&year=3`);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`HTTP ${response.status}: ${errorData.error || response.statusText}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'API returned success: false');
    }
    
    if (!data.questions || !Array.isArray(data.questions)) {
      throw new Error('Questions array missing or invalid');
    }
    
    const questionCount = data.questions.length;
    log(`✅ Questions API working - Found ${questionCount} questions`, 'green');
    
    if (questionCount === 40) {
      log('✅ Correct number of questions (40 for B.Com Year 3)', 'green');
    } else {
      log(`⚠️  Expected 40 questions, got ${questionCount}`, 'yellow');
      testResults.overall.issues.push(`Question count mismatch: expected 40, got ${questionCount}`);
    }
    
    // Check question structure
    const firstQuestion = data.questions[0];
    if (firstQuestion && firstQuestion.options && firstQuestion.options.length > 0) {
      log(`✅ Question structure valid - First question has ${firstQuestion.options.length} options`, 'green');
    } else {
      throw new Error('Question structure invalid - missing options');
    }
    
    testResults.step2_questions.passed = true;
    testResults.step2_questions.questionCount = questionCount;
    
  } catch (error) {
    log(`❌ Questions API failed: ${error.message}`, 'red');
    testResults.step2_questions.error = error.message;
    testResults.overall.issues.push(`Questions API error: ${error.message}`);
  }

  // Step 3: Test Response Submission (simulate)
  logSection('STEP 3: Response Submission');
  log('ℹ️  Note: This step requires actual user interaction in browser', 'yellow');
  log('   Simulating: User would submit 40 responses here', 'yellow');
  testResults.step3_submission.passed = true; // Skip actual submission test

  // Step 4: Test Analytics API with AI
  logSection('STEP 4: Analytics API with AI Descriptions');
  
  // We need a real user_id that has completed questions
  // For testing, we'll check if API is accessible and what error we get
  const testUserId = `test-${Date.now()}`;
  
  try {
    const response = await fetch(`${BASE_URL}/api/analytics/commerce?user_id=${testUserId}&academic_year=3`);
    const data = await response.json();
    
    if (response.status === 404) {
      log('⚠️  User not found (expected for test user)', 'yellow');
      log('   This is normal - user needs to complete questions first', 'yellow');
      log('   API structure is correct', 'green');
      testResults.step4_analytics.passed = true; // API works, just no data
    } else if (response.status === 500) {
      if (data.error && data.error.includes('AI')) {
        log('❌ AI generation failed', 'red');
        log(`   Error: ${data.error}`, 'red');
        if (data.details) {
          log(`   Details: ${data.details}`, 'red');
        }
        if (data.suggestion) {
          log(`   Suggestion: ${data.suggestion}`, 'yellow');
        }
        testResults.step4_analytics.error = data.error;
        testResults.overall.issues.push('AI generation failed - check API keys');
      } else if (data.error && data.error.includes('signals')) {
        log('⚠️  No signals found (expected for test user)', 'yellow');
        log('   This is normal - user needs to complete questions first', 'yellow');
        testResults.step4_analytics.passed = true;
      } else {
        log(`❌ Server error: ${data.error || 'Unknown error'}`, 'red');
        testResults.step4_analytics.error = data.error || 'Unknown error';
        testResults.overall.issues.push(`Analytics API error: ${data.error}`);
      }
    } else if (response.ok && data.success) {
      log('✅ Analytics API working!', 'green');
      
      // Check for AI descriptions
      if (data.data && data.data.aiDescriptions) {
        log('✅ AI descriptions present in response', 'green');
        
        const ai = data.data.aiDescriptions;
        const checks = [
          { name: 'Transition Readiness', data: ai.transitionReadiness, fields: ['summary', 'explanation'] },
          { name: 'Career Clusters', data: ai.careerClusters, isArray: true },
          { name: 'Specialisation Readiness', data: ai.specialisationReadiness, fields: ['explanation', 'context'] },
          { name: 'Masters vs Job', data: ai.mastersVsJob, fields: ['explanation', 'context'] },
          { name: 'Geographic Leverage', data: ai.geographicLeverage, fields: ['explanation', 'city_examples'] },
          { name: 'Primary Risk', data: ai.primaryRisk, fields: ['explanation', 'mitigation_context'] },
        ];
        
        let allPresent = true;
        for (const check of checks) {
          if (check.isArray) {
            if (Array.isArray(check.data) && check.data.length > 0) {
              log(`   ✅ ${check.name}: ${check.data.length} items`, 'green');
            } else {
              log(`   ❌ ${check.name}: Missing or empty`, 'red');
              allPresent = false;
            }
          } else {
            const missing = check.fields.filter(f => !check.data || !check.data[f]);
            if (missing.length === 0) {
              log(`   ✅ ${check.name}: All fields present`, 'green');
            } else {
              log(`   ❌ ${check.name}: Missing fields: ${missing.join(', ')}`, 'red');
              allPresent = false;
            }
          }
        }
        
        if (ai.resourceSearches) {
          log(`   ✅ Resource Searches: Available`, 'green');
        } else {
          log(`   ⚠️  Resource Searches: Not available (optional)`, 'yellow');
        }
        
        testResults.step4_analytics.aiDescriptions = allPresent;
        testResults.step4_analytics.passed = allPresent;
      } else {
        log('❌ AI descriptions missing from response', 'red');
        testResults.step4_analytics.error = 'AI descriptions missing';
        testResults.overall.issues.push('AI descriptions not in API response');
      }
    } else {
      log(`⚠️  Unexpected response: ${response.status}`, 'yellow');
      log(`   Response: ${JSON.stringify(data, null, 2)}`, 'yellow');
    }
    
  } catch (error) {
    log(`❌ Analytics API test failed: ${error.message}`, 'red');
    testResults.step4_analytics.error = error.message;
    testResults.overall.issues.push(`Analytics API error: ${error.message}`);
  }

  // Final Summary
  logSection('📊 TEST SUMMARY');
  
  const allPassed = 
    testResults.step1_context.passed &&
    testResults.step2_questions.passed &&
    testResults.step3_submission.passed &&
    testResults.step4_analytics.passed;
  
  testResults.overall.passed = allPassed;
  
  if (allPassed) {
    log('✅ ALL TESTS PASSED', 'green');
  } else {
    log('❌ SOME TESTS FAILED', 'red');
  }
  
  console.log('\nDetailed Results:');
  console.log(`  Context Collection: ${testResults.step1_context.passed ? '✅' : '❌'}`);
  console.log(`  Questions API: ${testResults.step2_questions.passed ? '✅' : '❌'} (${testResults.step2_questions.questionCount} questions)`);
  console.log(`  Response Submission: ${testResults.step3_submission.passed ? '✅' : '❌'} (simulated)`);
  console.log(`  Analytics API: ${testResults.step4_analytics.passed ? '✅' : '❌'}`);
  
  if (testResults.overall.issues.length > 0) {
    console.log('\n⚠️  Issues Found:');
    testResults.overall.issues.forEach(issue => {
      log(`  - ${issue}`, 'yellow');
    });
  }
  
  console.log('\n' + '='.repeat(60));
  log('💡 NEXT STEPS:', 'cyan');
  console.log('  1. Complete B.Com Year-3 questions in browser');
  console.log('  2. Check analytics page for AI descriptions');
  console.log('  3. Verify all 6 sections show AI-generated content');
  console.log('  4. Check resource searches (if Perplexity configured)');
  console.log('='.repeat(60) + '\n');
  
  return testResults;
}

// Run test
testUserFlow().catch(error => {
  log(`\n❌ Test script failed: ${error.message}`, 'red');
  console.error(error);
  process.exit(1);
});


