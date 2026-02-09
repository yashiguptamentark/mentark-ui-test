import { test, expect } from '@playwright/test';

/**
 * JMC Year 3 End-to-End Flow
 *
 * Simulates a real user:
 * 1. Goes through Graduate Analytics wizard and selects JMC (Mass Communication), Year 3
 * 2. Fills the profile modal
 * 3. Loads questions, answers all of them
 * 4. Completes the assessment and lands on the JMC results page
 */

test.describe('JMC Year 3 End-to-End Flow', () => {
  test('complete JMC Year 3 assessment and load analytics', async ({ page }) => {
    // Step 1: Navigate to Graduate Analytics
    await page.goto('/graduate-analytics');
    await expect(page).toHaveURL(/graduate-analytics/);

    // Step 2: Select level - Undergraduate
    await page.getByText(/Undergraduate/i).click();

    // Step 3: Select degree type - Arts & Humanities
    await page.getByRole('button', { name: /Arts & Humanities/i }).click();

    // Step 4: Select stream - BA Mass Communication / Media Studies (JMC)
    await page.getByRole('button', { name: /BA Mass Communication \/ Media Studies/i }).click();

    // Step 5: Specialization - skip (not needed for JMC)
    console.log('📍 Step 5: Handling specialization screen...');
    
    // Wait for specialization screen to appear first
    await page.waitForSelector('text=Do you have a specialization', { timeout: 10_000 }).catch(() => {
      console.log('⚠️  Specialization screen heading not found');
    });
    
    // Try multiple selectors for the skip button
    let skipButton = page.locator('button:has-text("Skip this step")');
    let skipButtonFound = await skipButton.isVisible({ timeout: 5000 }).catch(() => false);
    
    if (!skipButtonFound) {
      // Try alternative selector - might be a link instead of button
      skipButton = page.locator('text=Skip this step').first();
      skipButtonFound = await skipButton.isVisible({ timeout: 5000 }).catch(() => false);
    }
    
    if (!skipButtonFound) {
      // Try getting by role
      skipButton = page.getByRole('button', { name: /skip/i });
      skipButtonFound = await skipButton.isVisible({ timeout: 5000 }).catch(() => false);
    }
    
    if (skipButtonFound) {
      console.log('✅ Skip specialization button found, clicking...');
      await skipButton.click();
      // Wait for screen transition
      await page.waitForTimeout(2000);
      
      // Verify we've moved past specialization screen
      const stillOnSpecScreen = await page.locator('text=Do you have a specialization').isVisible({ timeout: 2000 }).catch(() => false);
      if (stillOnSpecScreen) {
        throw new Error('Still on specialization screen after clicking skip');
      }
      console.log('✅ Successfully skipped specialization screen');
    } else {
      console.log('⚠️  Skip button not found, checking if already on year screen...');
      // Maybe we're already past specialization, check for year screen
      const yearScreenVisible = await page.locator('text=/Which year|Year [123]/').first().isVisible({ timeout: 2000 }).catch(() => false);
      if (!yearScreenVisible) {
        throw new Error('Cannot find skip button and not on year screen');
      }
    }

    // Step 6: Select Year 3
    console.log('📍 Step 6: Selecting Year 3...');
    
    // Wait for year screen to appear - try multiple strategies
    let yearScreenFound = false;
    
    // Strategy 1: Wait for heading text
    try {
      await page.getByText(/Which year are you in\?/i).waitFor({ timeout: 10_000 });
      console.log('✅ Year screen heading found');
      yearScreenFound = true;
    } catch (e) {
      console.log('⚠️  Year screen heading not found, trying alternative...');
    }
    
    // Strategy 2: Wait for any Year button (Year 1, Year 2, or Year 3)
    if (!yearScreenFound) {
      try {
        await page.locator('button:has-text("Year 1"), button:has-text("Year 2"), button:has-text("Year 3")').first().waitFor({ timeout: 10_000 });
        console.log('✅ Year button found');
        yearScreenFound = true;
      } catch (e) {
        console.log('⚠️  Year buttons not found, trying text pattern...');
      }
    }
    
    // Strategy 3: Wait for text pattern
    if (!yearScreenFound) {
      try {
        await page.locator('text=/Year [123]/').first().waitFor({ timeout: 10_000 });
        console.log('✅ Year text pattern found');
        yearScreenFound = true;
      } catch (e) {
        console.log('⚠️  Year text pattern not found');
      }
    }
    
    if (!yearScreenFound) {
      // Take a screenshot for debugging
      await page.screenshot({ path: 'test-results/year-screen-debug.png' });
      throw new Error('Year screen not found after specialization skip');
    }
    
    // Additional wait to ensure screen is fully rendered
    await page.waitForTimeout(500);
    
    // Now find and click Year 3 button
    const year3Button = page.locator('button:has-text("Year 3")').first();
    await year3Button.waitFor({ timeout: 10_000 });
    await year3Button.click();
    await page.waitForTimeout(1000); // Wait for click to register and screen transition
    console.log('✅ Year 3 selected');

    // Step 7: Context-locked screen - wait for it to appear, then click "Start Questions"
    console.log('📍 Step 7: Waiting for context-locked screen...');
    
    // Wait for context-locked screen to appear
    await page.waitForSelector('text=Context Locked', { timeout: 15_000 }).catch(() => {
      // Alternative: wait for "Start Questions" button
      return page.locator('button:has-text("Start Questions")').first().waitFor({ timeout: 15_000 });
    });
    
    await page.waitForTimeout(500); // Ensure screen is fully rendered
    
    const startQuestionsButton = page.locator('button:has-text("Start Questions")').first();
    await startQuestionsButton.waitFor({ timeout: 10_000 });
    console.log('✅ Start Questions button found, clicking...');
    await startQuestionsButton.click();
    
    // Wait for profile modal to appear
    console.log('📍 Step 8: Waiting for profile modal...');
    await page.waitForTimeout(1500); // Give time for modal animation
    
    // Wait for profile modal to be visible
    await page.getByText(/Complete Your Profile/i).waitFor({ timeout: 15_000 });
    console.log('✅ Profile modal appeared');
    
    // Additional wait to ensure modal is fully rendered
    await page.waitForTimeout(500);

    // Full name
    await page.fill('input[placeholder="Enter your full name"]', 'Test JMC User');

    // Age (pick any valid age)
    await page.locator('button', { hasText: '19' }).first().click();

    // Gender
    await page.locator('button', { hasText: 'Male' }).first().click();

    // City - open dropdown, search, and select first match
    const cityButton = page.locator('button:has-text("Select city")').first();
    await cityButton.click();
    await page.fill('input[placeholder="Search city or state..."]', 'Mumbai');
    await page.waitForTimeout(500); // Wait for dropdown to populate
    const firstCityOption = page.locator('button', { hasText: 'Mumbai' }).first();
    await firstCityOption.waitFor({ timeout: 5000 });
    await firstCityOption.click();
    await page.waitForTimeout(500);

    // Institution name (for Graduate level)
    const institutionInput = page.locator('input[placeholder*="institution"], input[placeholder*="school"], input[placeholder*="college"]').first();
    await institutionInput.waitFor({ timeout: 10_000 });
    await institutionInput.fill('Test Media College');
    await page.waitForTimeout(500);

    // College Name (separate field for Graduate level)
    // Try to find college name input - it might be a separate field
    const collegeInputs = page.locator('input').all();
    const inputs = await collegeInputs;
    let collegeNameFilled = false;
    for (const input of inputs) {
      const placeholder = await input.getAttribute('placeholder').catch(() => '');
      if (placeholder && (placeholder.toLowerCase().includes('college') || placeholder.toLowerCase().includes('institution'))) {
        const value = await input.inputValue().catch(() => '');
        if (!value || value.trim() === '') {
          await input.fill('Test Media College');
          collegeNameFilled = true;
          break;
        }
      }
    }
    
    if (!collegeNameFilled) {
      // Fallback: try common selectors
      const fallbackInput = page.locator('input[type="text"]').nth(-1); // Last text input
      await fallbackInput.fill('Test Media College').catch(() => {
        console.log('⚠️  Could not fill college name input, continuing...');
      });
    }
    await page.waitForTimeout(500);

    // Submit profile - wait for button to be enabled
    console.log('📍 Submitting profile form...');
    const saveButton = page.locator('button:has-text("Save & Continue"), button:has-text("Save")').first();
    await saveButton.waitFor({ timeout: 10_000 });
    
    // Check if button is disabled (might indicate validation errors)
    const isDisabled = await saveButton.isDisabled().catch(() => false);
    if (isDisabled) {
      // Check for validation errors
      const errorMessages = await page.locator('text=/required|error|invalid/i').allTextContents().catch(() => []);
      if (errorMessages.length > 0) {
        throw new Error(`Form validation errors: ${errorMessages.join(', ')}`);
      }
      throw new Error('Save button is disabled - form may have validation errors');
    }
    
    await saveButton.click();
    
    // Wait for modal to close and navigation to start
    console.log('📍 Waiting for profile modal to close and navigation...');
    await page.waitForTimeout(2000);
    
    // Wait for either navigation or check if we're still on the same page
    try {
      // Wait for navigation to questions page
      await page.waitForURL(/graduate-analytics\/questions/, { timeout: 30_000 });
      console.log('✅ Navigated to questions page');
    } catch (e) {
      // Check if there's an error message
      const errorText = await page.locator('text=/error|Error|failed|Failed/').first().textContent().catch(() => '');
      if (errorText) {
        throw new Error(`Profile submission error: ${errorText}`);
      }
      
      // Check current URL
      const currentUrl = page.url();
      console.log(`⚠️  Current URL after profile submission: ${currentUrl}`);
      
      // Try waiting a bit more
      await page.waitForTimeout(3000);
      const finalUrl = page.url();
      if (!finalUrl.includes('questions')) {
        throw new Error(`Expected navigation to questions page, but stayed on: ${finalUrl}`);
      }
    }

    // Wait for questions to load - try multiple selectors
    console.log('📍 Waiting for questions to load...');
    try {
      // Try regex pattern first (more flexible)
      await page.waitForSelector('text=/Question \\d+ of/', { timeout: 30_000 });
      console.log('✅ Questions loaded (found question counter)');
    } catch (e) {
      // Try alternative selectors
      const alternatives = [
        'text=/Question/',
        'button[class*="border-slate"]',
        'button[class*="rounded-xl"]',
        'text=/of \\d+/',
      ];
      
      let found = false;
      for (const selector of alternatives) {
        try {
          await page.waitForSelector(selector, { timeout: 5000 });
          console.log(`✅ Questions loaded (found via: ${selector})`);
          found = true;
          break;
        } catch {
          continue;
        }
      }
      
      if (!found) {
        // Take screenshot for debugging
        await page.screenshot({ path: 'test-results/questions-page-debug.png' });
        throw new Error('Questions did not load - no question elements found');
      }
    }
    
    // Additional wait to ensure questions are fully rendered
    await page.waitForTimeout(1000);

    // Step 10: Answer all questions (JMC Y3 uses ~50 questions)
    const expectedQuestions = 50;
    let questionsAnswered = 0;

    // Helper to get current question number from "Question X of Y"
    const getCurrentQuestionNumber = async () => {
      const qText = await page
        .locator('text=/Question \\d+ of/').first()
        .textContent()
        .catch(() => '');
      const match = qText ? qText.match(/Question (\d+) of/) : null;
      return match ? parseInt(match[1], 10) : NaN;
    };

    while (questionsAnswered < expectedQuestions) {
      try {
        // Wait for question to be visible - use simpler selector
        await page.waitForSelector('button[class*="rounded-xl"], button[class*="border"]', {
          timeout: 10_000,
        });

        // Find option buttons - exclude navigation buttons
        const optionButtons = page
          .locator('button[class*="rounded-xl"]')
          .filter({ hasText: /.+/ })
          .filter({ hasNotText: /Next|Complete|Back|Save/ });
        
        const optionCount = await optionButtons.count();

        if (optionCount === 0) {
          // Try alternative: any button with text that's not a navigation button
          const altButtons = page.locator('button')
            .filter({ hasText: /.+/ })
            .filter({ hasNotText: /Next|Complete|Back|Save|Continue/ });
          const altCount = await altButtons.count();
          
          if (altCount === 0) {
            console.log(`⚠️  Question ${questionsAnswered + 1}: No options found, checking page state...`);
            await page.waitForTimeout(2000);
            // Check if we're on results page already
            if (page.url().includes('results')) {
              console.log('✅ Already on results page');
              break;
            }
            throw new Error(`No answer options found on question ${questionsAnswered + 1}`);
          }
          
          // Use alternative buttons
          const firstOption = altButtons.first();
          await firstOption.waitFor({ state: 'visible', timeout: 5000 });
          await firstOption.click();
        } else {
          // Use filtered option buttons
          const firstOption = optionButtons.first();
          await firstOption.waitFor({ state: 'visible', timeout: 5000 });
          await firstOption.click();
        }
        
        await page.waitForTimeout(500); // Wait for selection to register
        
        const nextButton = page.locator('button:has-text("Next")').first();
        const nextInitiallyDisabled = await nextButton.isDisabled().catch(() => false);

        // Wait for Next to become enabled (if it was disabled)
        if (nextInitiallyDisabled) {
          let tries = 0;
          let enabled = false;
          while (!enabled && tries < 20) {
            await page.waitForTimeout(200);
            enabled = !(await nextButton.isDisabled().catch(() => false));
            tries++;
          }
        } else {
          await page.waitForTimeout(300);
        }

        // Move to next question or finish
        // If there's a Next button and we're not on the last question, click it
        if (questionsAnswered < expectedQuestions - 1) {
          if (await nextButton.isVisible().catch(() => false)) {
            await nextButton.click();
            await page.waitForTimeout(500); // Wait for next question to load
          }
        }

        questionsAnswered++;
        
        if (questionsAnswered % 10 === 0) {
          console.log(`  ✓ Answered ${questionsAnswered}/${expectedQuestions} questions`);
        }
        
        // Check if we've reached the last question
        if (questionsAnswered >= expectedQuestions) {
          break;
        }
      } catch (error) {
        console.error(`Error answering question ${questionsAnswered + 1}:`, error);
        // Check if we're already on results page
        if (page.url().includes('results')) {
          console.log('✅ Navigated to results page');
          break;
        }
        throw error;
      }
    }

    // Step 11: Click "Complete Assessment" on the last question
    const completeButton = page.locator('button:has-text("Complete Assessment")').first();
    await completeButton.waitFor({ timeout: 20_000 });
    await completeButton.click();

    // Step 12: Wait for redirect to JMC results page
    await page.waitForURL(/\/graduate-analytics\/results\/jmc/, { timeout: 30_000 });

    // Verify that analytics content is present
    // We expect at least some of the core indices labels to appear
    await page.waitForSelector('text=Field/Desk', { timeout: 20_000 });
    await page.waitForSelector('text=Communication', { timeout: 20_000 });

    // Sanity check: no generic error screen
    const errorHeading = page.locator('text=Error Loading Analytics');
    expect(await errorHeading.count()).toBe(0);
  });
});

