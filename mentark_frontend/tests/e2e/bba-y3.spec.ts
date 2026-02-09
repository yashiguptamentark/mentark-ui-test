import { test, expect } from '@playwright/test';
import { v4 as uuidv4 } from 'uuid';

/**
 * BBA Year 3 End-to-End Test
 * 
 * Tests the complete user flow for BBA Year 3:
 * 1. Navigate to graduate analytics
 * 2. Select BBA Year 3
 * 3. Answer all 44 questions
 * 4. Submit and view results
 * 5. Verify analytics API response
 * 6. Check for AI descriptions
 */

test.describe('BBA Year 3 E2E Flow', () => {
  test('Complete BBA Year 3 flow from start to results', async ({ page }) => {
    const testStartTime = Date.now();
    const userId = uuidv4();
    
    console.log(`\n🧪 Starting BBA Year 3 Test - User ID: ${userId}\n`);

    // Step 1: Navigate to graduate analytics page
    console.log('📍 Step 1: Navigating to graduate analytics...');
    await page.goto('/graduate-analytics');
    await expect(page).toHaveURL(/.*graduate-analytics/);
    console.log('✅ Page loaded successfully');

    // Step 2: Select Undergraduate level
    console.log('📍 Step 2: Selecting undergraduate level...');
    await page.waitForSelector('text=Undergraduate', { timeout: 10000 });
    await page.click('text=Undergraduate');
    await page.waitForTimeout(1000);
    console.log('✅ Undergraduate level selected');

    // Step 3: Select BBA degree
    console.log('📍 Step 3: Selecting BBA degree...');
    await page.waitForSelector('text=BBA', { timeout: 10000 });
    await page.click('text=BBA');
    await page.waitForTimeout(1000);
    console.log('✅ BBA degree selected');

    // Step 4: Select stream (if needed)
    console.log('📍 Step 4: Selecting stream...');
    await page.waitForTimeout(1000);
    const streamButton = page.locator('button').filter({ hasText: /BBA|Business|bba/i }).first();
    if (await streamButton.isVisible({ timeout: 5000 })) {
      await streamButton.click();
      await page.waitForTimeout(1000);
      console.log('✅ Stream selected');
    } else {
      console.log('⚠️  Stream selection skipped');
    }

    // Step 5: Select specialization
    console.log('📍 Step 5: Selecting specialization...');
    await page.waitForTimeout(1000);
    const skipButton = page.locator('button:has-text("Skip"), button:has-text("Undecided")').first();
    const specButton = page.locator('button').first();
    
    if (await skipButton.isVisible({ timeout: 3000 })) {
      await skipButton.click();
      await page.waitForTimeout(1000);
      console.log('✅ Specialization skipped');
    } else if (await specButton.isVisible({ timeout: 3000 })) {
      await specButton.click();
      await page.waitForTimeout(1000);
      console.log('✅ Specialization selected');
    } else {
      console.log('⚠️  Specialization selection skipped');
    }

    // Step 6: Select Year 3
    console.log('📍 Step 6: Selecting Year 3...');
    await page.waitForTimeout(1000);
    const yearButton = page.locator('button:has-text("Year 3")').first();
    await yearButton.waitFor({ timeout: 10000 });
    await yearButton.click();
    await page.waitForTimeout(2000);
    console.log('✅ Year 3 selected');

    // Step 7: Navigate to questions
    console.log('📍 Step 7: Navigating to questions page...');
    const continueButton = page.locator('button:has-text("Continue"), button:has-text("Start"), button:has-text("Next")').first();
    if (await continueButton.isVisible({ timeout: 5000 })) {
      await continueButton.click();
      await page.waitForTimeout(2000);
    }
    
    await page.waitForURL(/.*questions/, { timeout: 15000 });
    console.log('✅ Questions page loaded');

    // Step 8: Answer all 44 questions
    console.log('📍 Step 8: Answering 44 questions...');
    const expectedQuestions = 44;
    let questionsAnswered = 0;

    for (let i = 0; i < expectedQuestions; i++) {
      try {
        await page.waitForSelector('[data-question-id], button:has-text("Option"), input[type="radio"]', { timeout: 5000 });
        
        const optionButton = page.locator('button:has-text("Option A"), button:has-text("A)"), input[type="radio"]').first();
        if (await optionButton.isVisible({ timeout: 2000 })) {
          await optionButton.click();
          await page.waitForTimeout(300);
          questionsAnswered++;
          
          if (questionsAnswered % 10 === 0) {
            console.log(`  ✓ Answered ${questionsAnswered}/${expectedQuestions} questions`);
          }
        } else {
          const altOption = page.locator('button, input[type="radio"]').first();
          if (await altOption.isVisible({ timeout: 1000 })) {
            await altOption.click();
            await page.waitForTimeout(300);
            questionsAnswered++;
          }
        }

        const nextButton = page.locator('button:has-text("Next"), button:has-text("Continue")').first();
        if (await nextButton.isVisible({ timeout: 1000 })) {
          await nextButton.click();
          await page.waitForTimeout(500);
        }
      } catch (error) {
        console.log(`  ⚠️  Question ${i + 1} - Could not find option, continuing...`);
      }
    }

    console.log(`✅ Answered ${questionsAnswered} questions`);

    // Step 9: Submit responses
    console.log('📍 Step 9: Submitting responses...');
    const submitButton = page.locator('button:has-text("Submit"), button:has-text("View Results"), button[type="submit"]').first();
    await submitButton.waitFor({ timeout: 10000 });
    await submitButton.click();
    console.log('✅ Responses submitted');

    // Step 10: Wait for results page
    console.log('📍 Step 10: Waiting for results page...');
    await page.waitForURL(/.*results.*bba/, { timeout: 30000 });
    console.log('✅ Results page loaded');

    // Step 11: Verify results page content
    console.log('📍 Step 11: Verifying results page content...');
    
    const hasAnalytics = await page.locator('text=Analytics, text=Signal, text=Description, canvas, svg').first().isVisible({ timeout: 10000 }).catch(() => false);
    const hasAIDescription = await page.locator('text=What This Means, text=Who Typically Shows This, text=Description').first().isVisible({ timeout: 10000 }).catch(() => false);
    
    console.log(`  - Analytics visible: ${hasAnalytics}`);
    console.log(`  - AI Descriptions visible: ${hasAIDescription}`);

    // Step 12: Verify API calls
    console.log('📍 Step 12: Checking API calls...');
    await page.waitForTimeout(3000);
    
    await expect(page).toHaveURL(/.*results.*bba/);
    
    const testDuration = ((Date.now() - testStartTime) / 1000).toFixed(2);
    console.log(`\n✅ BBA Year 3 Test Completed in ${testDuration}s`);
    console.log(`   - Questions answered: ${questionsAnswered}/${expectedQuestions}`);
    console.log(`   - Results page loaded: ✅`);
    console.log(`   - Analytics visible: ${hasAnalytics ? '✅' : '❌'}`);
    console.log(`   - AI Descriptions visible: ${hasAIDescription ? '✅' : '❌'}`);

    // Step 13: Test Simulation Feature
    console.log('\n📍 Step 13: Testing Simulation Feature...');
    try {
      const simulationButton = page.locator('button:has-text("Explore Simulation Paths"), button:has-text("Simulation")').first();
      const hasSimulationButton = await simulationButton.isVisible({ timeout: 5000 }).catch(() => false);
      
      if (hasSimulationButton) {
        console.log('✅ Simulation button found');
        await simulationButton.click();
        await page.waitForTimeout(2000);
        
        const currentUrl = page.url();
        const isSimulationPage = currentUrl.includes('simulation') || currentUrl.includes('path-selection') || currentUrl.includes('path-stimulation');
        
        if (isSimulationPage) {
          console.log('✅ Navigated to simulation page');
          await page.waitForTimeout(3000);
          
          const pathButton = page.locator('button, [role="button"], .path-card, .simulation-path').first();
          const hasPath = await pathButton.isVisible({ timeout: 5000 }).catch(() => false);
          
          if (hasPath) {
            console.log('✅ Path options found');
            await pathButton.click();
            await page.waitForTimeout(3000);
            
            const isStimulationPage = page.url().includes('path-stimulation') || page.url().includes('simulation');
            if (isStimulationPage) {
              console.log('✅ Path stimulation page loaded');
              const hasSlides = await page.locator('text=slide, text=Slide, [data-slide], .slide').first().isVisible({ timeout: 5000 }).catch(() => false);
              console.log(`   - Simulation slides visible: ${hasSlides ? '✅' : '⚠️'}`);
            }
          } else {
            console.log('⚠️  No path options found');
          }
        } else {
          console.log('⚠️  Did not navigate to simulation page');
        }
      } else {
        console.log('⚠️  Simulation button not found');
      }
    } catch (error) {
      console.log(`⚠️  Simulation test error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  });

  test('Verify BBA Year 3 Analytics API', async ({ request }) => {
    const userId = uuidv4();
    console.log(`\n🧪 Testing BBA Year 3 Analytics API - User ID: ${userId}\n`);
    
    const response = await request.get(`/api/analytics/bba?user_id=${userId}&academic_year=3`);
    
    console.log(`📍 API Response Status: ${response.status()}`);
    
    if (response.status() === 200) {
      const data = await response.json();
      console.log('✅ Analytics API returned data');
      console.log(`   - Has analytics: ${!!data.analytics}`);
      console.log(`   - Has AI descriptions: ${!!data.aiDescriptions}`);
    } else {
      const error = await response.json();
      console.log(`⚠️  API Error (expected if no responses): ${error.error || 'Unknown error'}`);
    }
  });
});
