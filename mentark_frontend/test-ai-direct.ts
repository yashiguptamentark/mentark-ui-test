/**
 * Direct AI Test Script
 * Tests why AI is not returning responses in BBA analytics
 */

import { AIGateway } from './src/lib/orchestration/aiGateway';

async function testAIGateway() {
  console.log('=== AI Gateway Direct Test ===\n');

  // Test 1: Check environment variables
  console.log('1. Checking Environment Variables:');
  console.log('   OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '✅ Set (length: ' + process.env.OPENAI_API_KEY.length + ')' : '❌ NOT SET');
  console.log('   GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? '✅ Set (length: ' + process.env.GEMINI_API_KEY.length + ')' : '❌ NOT SET');
  console.log('   PERPLEXITY_API_KEY:', process.env.PERPLEXITY_API_KEY ? '✅ Set (length: ' + process.env.PERPLEXITY_API_KEY.length + ')' : '❌ NOT SET');
  console.log();

  // Test 2: Test OpenAI call
  console.log('2. Testing OpenAI API Call:');
  try {
    const gateway = new AIGateway();
    const testPrompt = 'Generate a simple JSON object: {"test": "success"}';
    
    const response = await gateway.callAI({
      role: 'explanation',
      prompt: testPrompt,
      model_preference: 'openai',
    });

    if (response.success) {
      console.log('   ✅ OpenAI call SUCCESSFUL');
      console.log('   Content preview:', response.content?.substring(0, 100));
      console.log('   Model used:', response.model_used);
    } else {
      console.log('   ❌ OpenAI call FAILED');
      console.log('   Error:', response.error);
      console.log('   Validation passed:', response.validation_passed);
    }
  } catch (error) {
    console.log('   ❌ OpenAI call THREW ERROR');
    console.log('   Error:', error instanceof Error ? error.message : String(error));
    if (error instanceof Error && error.stack) {
      console.log('   Stack:', error.stack.split('\n').slice(0, 5).join('\n'));
    }
  }
  console.log();

  // Test 3: Test Gemini call
  console.log('3. Testing Gemini API Call:');
  try {
    const gateway = new AIGateway();
    const testPrompt = 'Generate a simple JSON object: {"test": "success"}';
    
    const response = await gateway.callAI({
      role: 'explanation',
      prompt: testPrompt,
      model_preference: 'gemini',
    });

    if (response.success) {
      console.log('   ✅ Gemini call SUCCESSFUL');
      console.log('   Content preview:', response.content?.substring(0, 100));
      console.log('   Model used:', response.model_used);
    } else {
      console.log('   ❌ Gemini call FAILED');
      console.log('   Error:', response.error);
      console.log('   Validation passed:', response.validation_passed);
    }
  } catch (error) {
    console.log('   ❌ Gemini call THREW ERROR');
    console.log('   Error:', error instanceof Error ? error.message : String(error));
    if (error instanceof Error && error.stack) {
      console.log('   Stack:', error.stack.split('\n').slice(0, 5).join('\n'));
    }
  }
  console.log();

  // Test 4: Test BBA Y1 AI description generation
  console.log('4. Testing BBA Y1 AI Description Generation:');
  try {
    // Mock minimal analytics data
    const mockAnalytics = {
      indices: {
        routine_formation: 0.75,
        learning_engagement: 0.68,
        consistency_seed: 0.72,
        autonomy_comfort: 0.70,
        confidence_formation: 0.65,
        curiosity_openness: 0.73,
        exploration_readiness: 0.69,
      },
      adjustment_rhythm: 'smooth_settling',
      learning_orientation: 'mixed',
      habit_seeds: 0.70,
      exploration_comfort: 0.72,
      confidence_formation: 0.65,
      interest_diversity: 0.71,
      engagement_readiness: 0.68,
      primary_insight: 'healthy_foundation',
      career_path_signals: {
        corporate_management: 0.75,
        entrepreneurship: 0.68,
        finance_banking: 0.72,
      },
    };

    const mockSignals = {
      routine_formation: 0.75,
      learning_engagement: 0.68,
      consistency_seed: 0.72,
      autonomy_comfort: 0.70,
      confidence_formation: 0.65,
      curiosity_openness: 0.73,
      exploration_readiness: 0.69,
    };

    // Import and test the actual function
    const { generateBBAY1AIDescriptions } = await import('./src/lib/ai/bbaY1AILanguageLayer');
    
    console.log('   Attempting to generate AI descriptions...');
    const startTime = Date.now();
    
    const descriptions = await generateBBAY1AIDescriptions(mockAnalytics as any, mockSignals as any);
    
    const duration = Date.now() - startTime;
    console.log('   ✅ BBA Y1 AI generation SUCCESSFUL');
    console.log('   Duration:', duration, 'ms');
    console.log('   Has foundationSnapshot:', !!descriptions.foundationSnapshot);
    console.log('   Has primaryInsight:', !!descriptions.primaryInsight);
    console.log('   Has focusAreas:', !!descriptions.focusAreas);
    console.log('   Has careerPathInsights:', !!descriptions.careerPathInsights);
  } catch (error) {
    console.log('   ❌ BBA Y1 AI generation FAILED');
    console.log('   Error:', error instanceof Error ? error.message : String(error));
    if (error instanceof Error && error.stack) {
      console.log('   Stack:', error.stack.split('\n').slice(0, 10).join('\n'));
    }
  }

  console.log('\n=== Test Complete ===');
}

// Run the test
testAIGateway()
  .then(() => {
    console.log('\n✅ All tests completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Test script failed:', error);
    process.exit(1);
  });

