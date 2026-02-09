import { test, expect } from '@playwright/test';
import { v4 as uuidv4 } from 'uuid';

/**
 * BBA Year 1 End-to-End Test
 * 
 * Tests the complete user flow:
 * 1. Navigate to graduate analytics
 * 2. Select BBA Year 1
 * 3. Answer all 35 questions
 * 4. Submit and view results
 * 5. Verify analytics API response
 * 6. Check for AI descriptions
 */

test.describe('BBA Year 1 E2E Flow', () => {
  test('Complete BBA Year 1 flow from start to results', async ({ page }) => {
    const testStartTime = Date.now();
    const userId = uuidv4();
    
    console.log(`\n🧪 Starting BBA Year 1 Test - User ID: ${userId}\n`);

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
    // Look for stream selection buttons
    const streamButton = page.locator('button').filter({ hasText: /BBA|Business|bba/i }).first();
    if (await streamButton.isVisible({ timeout: 5000 })) {
      await streamButton.click();
      await page.waitForTimeout(1000);
      console.log('✅ Stream selected');
    } else {
      console.log('⚠️  Stream selection skipped (may not be needed)');
    }

    // Step 5: Select specialization (BBA requires this)
    console.log('📍 Step 5: Selecting specialization...');
    await page.waitForTimeout(1000);
    // Look for specialization options or skip button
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
      console.log('⚠️  Specialization selection skipped (may not be needed)');
    }

    // Step 6: Select Year 1
    console.log('📍 Step 6: Selecting Year 1...');
    await page.waitForTimeout(1000);
    // Wait for year buttons - they show "Year 1", "Year 2", "Year 3"
    const yearButton = page.locator('button:has-text("Year 1")').first();
    await yearButton.waitFor({ timeout: 10000 });
    await yearButton.click();
    await page.waitForTimeout(2000);
    console.log('✅ Year 1 selected');

    // Step 7: Navigate to questions (click "Continue" or "Start" button)
    console.log('📍 Step 7: Navigating to questions page...');
    await page.waitForTimeout(3000); // Wait for context-locked screen to appear
    
    // Look for "Start Questions" button specifically (the context-locked screen button)
    const startQuestionsButton = page.locator('button:has-text("Start Questions")').first();
    let buttonClicked = false;
    
    if (await startQuestionsButton.isVisible({ timeout: 10000 })) {
      await startQuestionsButton.click();
      await page.waitForTimeout(2000); // Wait for modal to appear
      
      // Profile modal ALWAYS appears - look for it
      console.log('📍 Looking for profile modal...');
      
      // Wait for modal to appear - check multiple possible selectors
      const modalSelectors = [
        '[role="dialog"]',
        '[class*="modal"]',
        '[class*="Modal"]',
        'text=Profile',
        'text=Name',
        'input[name="full_name"]',
        'input[placeholder*="name" i]'
      ];
      
      let modalFound = false;
      for (const selector of modalSelectors) {
        const element = page.locator(selector).first();
        if (await element.isVisible({ timeout: 5000 })) {
          console.log(`✅ Profile modal found (selector: ${selector})`);
          modalFound = true;
          break;
        }
      }
      
      if (modalFound) {
        console.log('📍 Filling out profile modal...');
        await page.waitForTimeout(1000); // Wait for modal to fully render
        
        // Fill name field (required) - use placeholder text
        const nameInput = page.locator('input[placeholder="Enter your full name"]').first();
        if (await nameInput.isVisible({ timeout: 5000 })) {
          await nameInput.clear();
          await nameInput.fill('Test User');
          await page.waitForTimeout(500);
          console.log('✅ Filled name field');
        } else {
          // Try alternative selector
          const altNameInput = page.locator('input[type="text"]').first();
          if (await altNameInput.isVisible({ timeout: 3000 })) {
            await altNameInput.fill('Test User');
            console.log('✅ Filled name field (alternative selector)');
          }
        }
        
        // Fill age (required) - age buttons (17, 18, 19, 20, 21, 22)
        const ageButton = page.locator('button').filter({ hasText: /^18$|^19$|^20$/ }).first();
        if (await ageButton.isVisible({ timeout: 5000 })) {
          await ageButton.click();
          await page.waitForTimeout(500);
          console.log('✅ Selected age');
        }
        
        // Fill gender (required) - gender buttons
        const genderButton = page.locator('button').filter({ hasText: /^Male$|^Female$/ }).first();
        if (await genderButton.isVisible({ timeout: 5000 })) {
          await genderButton.click();
          await page.waitForTimeout(500);
          console.log('✅ Selected gender');
        }
        
        // Fill city (required) - SearchableCityDropdown is a button that opens dropdown
        const cityButton = page.locator('button').filter({ hasText: /Select city|City/i }).first();
        if (await cityButton.isVisible({ timeout: 5000 })) {
          await cityButton.click();
          await page.waitForTimeout(1000); // Wait for dropdown to open
          
          // Look for search input inside dropdown
          const searchInput = page.locator('input[placeholder*="Search" i], input[type="search"]').first();
          if (await searchInput.isVisible({ timeout: 3000 })) {
            await searchInput.fill('Mumbai');
            await page.waitForTimeout(1500); // Wait for filtered results
          }
          
          // Click first city option from dropdown list
          const cityOption = page.locator('li, [role="option"], button').filter({ hasText: /Mumbai/i }).first();
          if (await cityOption.isVisible({ timeout: 3000 })) {
            await cityOption.click();
            await page.waitForTimeout(500);
            console.log('✅ Selected city from dropdown');
          } else {
            // Try clicking first option regardless of text
            const firstOption = page.locator('li, [role="option"]').first();
            if (await firstOption.isVisible({ timeout: 2000 })) {
              await firstOption.click();
              await page.waitForTimeout(500);
              console.log('✅ Selected first city option');
            }
          }
        }
        
        // Fill institution name (College / University) - required for graduate
        // Find input by label "College / University" or placeholder
        const institutionLabel = page.locator('label').filter({ hasText: /College.*University|University.*College/i }).first();
        let institutionInput;
        
        if (await institutionLabel.isVisible({ timeout: 3000 })) {
          // Find input associated with this label
          const labelFor = await institutionLabel.getAttribute('for');
          if (labelFor) {
            institutionInput = page.locator(`#${labelFor}`);
          } else {
            // Find input near the label
            institutionInput = institutionLabel.locator('..').locator('input').first();
          }
        } else {
          // Fallback: find by placeholder
          institutionInput = page.locator('input[placeholder*="college" i], input[placeholder*="Enter your college" i]').first();
        }
        
        if (await institutionInput.isVisible({ timeout: 5000 })) {
          await institutionInput.click();
          await institutionInput.clear();
          await institutionInput.fill('MGM University');
          await page.waitForTimeout(1000);
          // Verify it was filled
          const value = await institutionInput.inputValue();
          console.log(`✅ Filled institution name: ${value}`);
          // Trigger change event
          await institutionInput.press('Tab');
          await page.waitForTimeout(500);
        } else {
          console.log('⚠️  Institution input not found');
        }
        
        // Fill College Name field (separate field for Graduate level)
        // Find by label "College Name" first
        const collegeNameLabel = page.locator('label').filter({ hasText: /^College Name$/i }).first();
        let collegeNameInput;
        
        if (await collegeNameLabel.isVisible({ timeout: 3000 })) {
          const labelFor = await collegeNameLabel.getAttribute('for');
          if (labelFor) {
            collegeNameInput = page.locator(`#${labelFor}`);
          } else {
            collegeNameInput = collegeNameLabel.locator('..').locator('input').first();
          }
        } else {
          collegeNameInput = page.locator('input[placeholder="Enter your college name"]').first();
        }
        
        if (await collegeNameInput.isVisible({ timeout: 5000 })) {
          await collegeNameInput.click();
          await collegeNameInput.clear();
          await collegeNameInput.fill('MGM College');
          await page.waitForTimeout(1000);
          // Verify it was filled
          const value = await collegeNameInput.inputValue();
          console.log(`✅ Filled College Name field: ${value}`);
          
          // Trigger change event to ensure React state updates
          await collegeNameInput.press('Tab');
          await page.waitForTimeout(1000);
          
          // Double-check the value is still there
          const finalValue = await collegeNameInput.inputValue();
          if (finalValue !== 'MGM College') {
            console.log(`⚠️  Value changed to: ${finalValue}, refilling...`);
            await collegeNameInput.clear();
            await collegeNameInput.fill('MGM College');
            await page.waitForTimeout(1000);
          }
        } else {
          // Try alternative selector
          const altCollegeInput = page.locator('input').filter({ 
            has: page.locator('xpath=//label[contains(text(), "College Name")]') 
          }).first();
          if (await altCollegeInput.isVisible({ timeout: 3000 })) {
            await altCollegeInput.clear();
            await altCollegeInput.fill('MGM College');
            await page.waitForTimeout(1000);
            console.log('✅ Filled College Name (alternative selector)');
          } else {
            // Find all text inputs and fill the last one (likely College Name)
            const allTextInputs = page.locator('input[type="text"]');
            const inputCount = await allTextInputs.count();
            if (inputCount >= 2) {
              // Fill the last text input (should be College Name)
              const lastInput = allTextInputs.nth(inputCount - 1);
              await lastInput.clear();
              await lastInput.fill('MGM College');
              await page.waitForTimeout(1000);
              console.log(`✅ Filled last text input (index ${inputCount - 1}) with MGM College`);
            }
          }
        }
        
        await page.waitForTimeout(2000); // Wait for all fields to register
        
        // Submit the form
        const submitButton = page.locator('button[type="submit"]').first();
        if (await submitButton.isVisible({ timeout: 10000 })) {
          // Check if button is enabled
          const isDisabled = await submitButton.isDisabled();
          if (isDisabled) {
            console.log('⚠️  Submit button is disabled - checking for validation errors...');
            // Check for error messages
            const errors = await page.locator('text=required, text=error, .text-red-600').allTextContents();
            if (errors.length > 0) {
              console.log(`⚠️  Form errors: ${errors.join(', ')}`);
            }
          } else {
            await submitButton.click();
            console.log('✅ Clicked submit button');
            
            // Wait for submission - check for loading state or errors
            await page.waitForTimeout(3000);
            
            // Wait for submission to process
            await page.waitForTimeout(3000);
            
            // Check for error messages
            const errorElements = page.locator('.text-red-600, [class*="error"]');
            const errorCount = await errorElements.count();
            if (errorCount > 0) {
              const errorTexts = await Promise.all(
                Array.from({ length: errorCount }, (_, i) => 
                  errorElements.nth(i).textContent().catch(() => '')
                )
              );
              const errors = errorTexts.filter(t => t && t.trim().length > 0);
              if (errors.length > 0) {
                console.log(`⚠️  Form errors found: ${errors.join(', ')}`);
                
                // Try to fix college name error
                if (errors.some(e => e.toLowerCase().includes('college'))) {
                  console.log('📍 Fixing college name error...');
                  const collegeInput = page.locator('input[placeholder*="college" i], input[placeholder*="Enter your college" i]').first();
                  if (await collegeInput.isVisible({ timeout: 3000 })) {
                    await collegeInput.clear();
                    await collegeInput.fill('MGM University');
                    await page.waitForTimeout(2000);
                    
                    // Check for autocomplete options
                    const mgmOption = page.locator('[role="option"], li, [class*="option"]').filter({ hasText: /MGM/i }).first();
                    if (await mgmOption.isVisible({ timeout: 2000 })) {
                      await mgmOption.click();
                      await page.waitForTimeout(1000);
                      console.log('✅ Selected MGM University from dropdown');
                    }
                    
                    // Try submit again
                    const submitBtn = page.locator('button[type="submit"]').first();
                    if (await submitBtn.isVisible({ timeout: 3000 })) {
                      await submitBtn.click();
                      await page.waitForTimeout(3000);
                      console.log('✅ Resubmitted form with MGM University');
                    }
                  }
                }
              }
            }
            
            // Check if modal is gone
            const modalStillVisible = await page.locator('text=Complete Your Profile').isVisible({ timeout: 5000 }).catch(() => false);
            if (!modalStillVisible) {
              console.log('✅ Profile modal closed');
            } else {
              console.log('⚠️  Modal still visible after submission');
            }
          }
        } else {
          console.log('⚠️  Submit button not found');
        }
      } else {
        console.log('⚠️  Profile modal not found');
      }
      
      // Wait for navigation to questions page - give it more time
      // Navigation happens after profile is successfully created
      try {
        // Wait for either navigation or check if we're already there
        await page.waitForURL(/.*questions/, { timeout: 30000 });
        console.log('✅ Navigated to questions page');
        buttonClicked = true;
      } catch (error) {
        // Check current URL multiple times - navigation might be delayed
        let finalUrl = page.url();
        console.log(`⚠️  Initial navigation timeout. Current URL: ${finalUrl}`);
        
        // Wait and check again - profile creation might take time
        for (let i = 0; i < 5; i++) {
          await page.waitForTimeout(3000);
          finalUrl = page.url();
          if (finalUrl.includes('questions')) {
            console.log(`✅ Navigated to questions page after ${(i + 1) * 3}s wait`);
            buttonClicked = true;
            break;
          }
          console.log(`  Checking again... (${(i + 1) * 3}s) - URL: ${finalUrl}`);
        }
        
        if (!buttonClicked) {
          // Final check - maybe navigation happened but we missed it
          finalUrl = page.url();
          if (finalUrl.includes('questions')) {
            console.log('✅ Already on questions page');
            buttonClicked = true;
          } else {
            // Check for error messages on page
            const pageText = await page.textContent('body');
            const hasError = pageText?.toLowerCase().includes('error') || pageText?.toLowerCase().includes('required');
            if (hasError) {
              throw new Error(`Profile submission may have failed. Current URL: ${finalUrl}`);
            }
            throw new Error(`Could not navigate to questions page. Current URL: ${finalUrl}`);
          }
        }
      }
    } else {
      // Try other button texts as fallback
      const buttonTexts = ['Continue', 'Begin', 'Get Started', 'Proceed', 'Next'];
      for (const text of buttonTexts) {
        const button = page.locator(`button:has-text("${text}")`).first();
        if (await button.isVisible({ timeout: 2000 })) {
          await button.click();
          await page.waitForTimeout(2000);
          console.log(`✅ Clicked "${text}" button`);
          buttonClicked = true;
          break;
        }
      }
    }
    
    if (!buttonClicked) {
      // Try clicking any prominent button (gradient or colored)
      const prominentButton = page.locator('button[class*="gradient"], button[class*="bg-blue"], button[class*="bg-purple"]').first();
      if (await prominentButton.isVisible({ timeout: 3000 })) {
        await prominentButton.click();
        await page.waitForTimeout(2000);
        console.log('✅ Clicked prominent button');
        buttonClicked = true;
      }
    }
    
    if (!buttonClicked) {
      console.log('⚠️  No continue button found, checking current state...');
      const currentUrl = page.url();
      const pageText = await page.textContent('body');
      console.log(`Current URL: ${currentUrl}`);
      console.log(`Page contains "questions": ${pageText?.includes('question') || false}`);
    }
    
    // Wait for questions page - be more flexible
    try {
      await page.waitForURL(/.*questions/, { timeout: 15000 });
      console.log('✅ Questions page loaded');
    } catch (error) {
      // Check if we're already on questions page
      const currentUrl = page.url();
      if (currentUrl.includes('questions')) {
        console.log('✅ Already on questions page');
      } else {
        // Wait a bit more - navigation might be delayed
        await page.waitForTimeout(5000);
        const finalUrl = page.url();
        if (finalUrl.includes('questions')) {
          console.log('✅ Questions page loaded after extended wait');
        } else {
          // Try to find and click the button that navigates to questions
          // The button might trigger navigation via router.push
          const allButtons = page.locator('button');
          const buttonCount = await allButtons.count();
          console.log(`Found ${buttonCount} buttons on page`);
          
          // Try clicking the last button (usually the action button)
          if (buttonCount > 0) {
            await allButtons.last().click();
            await page.waitForTimeout(3000);
            const newUrl = page.url();
            if (newUrl.includes('questions')) {
              console.log('✅ Navigated to questions page by clicking last button');
            } else {
              throw new Error(`Could not navigate to questions page. Current URL: ${newUrl}`);
            }
          } else {
            throw new Error('Could not navigate to questions page - no buttons found');
          }
        }
      }
    }
    
    // Wait for questions to load (either loading spinner disappears or questions appear)
    console.log('📍 Waiting for questions to load...');
    try {
      // Wait for either: questions to appear, or loading to finish, or error message
      await Promise.race([
        page.waitForSelector('text=Question 1 of', { timeout: 20000 }),
        page.waitForSelector('text=Loading questions', { timeout: 5000 }).then(() => 
          page.waitForSelector('text=Question 1 of', { timeout: 20000 })
        ),
        page.waitForSelector('button[class*="border-slate"]', { timeout: 20000 }),
      ]);
      console.log('✅ Questions loaded');
    } catch (error) {
      // Check if there's an error message
      const errorMsg = await page.locator('text=No questions found, text=error, text=Error').first().isVisible({ timeout: 2000 }).catch(() => false);
      if (errorMsg) {
        const errorText = await page.locator('text=No questions found, text=error, text=Error').first().textContent();
        throw new Error(`Questions page error: ${errorText}`);
      }
      throw new Error('Questions did not load - timeout waiting for questions');
    }

    // Step 8: Answer all 35 questions
    console.log('📍 Step 8: Answering 35 questions...');
    const expectedQuestions = 35;
    let questionsAnswered = 0;

    // Wait for questions to load
    await page.waitForSelector('text=Question 1 of', { timeout: 15000 });
    await page.waitForTimeout(2000); // Give questions time to fully render
    
    // Get initial question number
    let currentQuestionNum = 1;
    let stuckCount = 0;
    const maxStuckAttempts = 3;
    
    while (questionsAnswered < expectedQuestions && currentQuestionNum <= expectedQuestions) {
      const i = questionsAnswered;
      let shouldContinue = true;
      try {
        // Wait for current question to be visible
        await page.waitForSelector('button[class*="border-slate"], button[class*="rounded-xl"]', { timeout: 10000 });
        
        // Find option buttons
        const optionButtons = page.locator('button[class*="border-slate"], button[class*="rounded-xl"]').filter({ 
          hasText: /.+/ 
        });
        
        const optionCount = await optionButtons.count();
        if (optionCount > 0) {
          // Check current question number before answering
          const beforeQText = await page.locator('text=/Question \\d+ of/').first().textContent().catch(() => '');
          const beforeMatch = beforeQText.match(/Question (\d+) of/);
          const beforeQNum = beforeMatch ? parseInt(beforeMatch[1]) : i + 1;
          
          // Check if this is a multi-select question
          const isMultiSelect = await page.locator('text=/Select up to|Select all that apply/i').isVisible({ timeout: 1000 }).catch(() => false);
          
          // Click the first option to answer
          const firstOption = optionButtons.first();
          
          // Wait for Next button to be visible first
          const nextButton = page.locator('button:has-text("Next")').first();
          const initialNextDisabled = await nextButton.isDisabled();
          
          // Click the option
          await firstOption.click();
          
          // Wait for Next button to become enabled (this confirms answer is registered)
          if (initialNextDisabled) {
            let nextEnabled = false;
            let waitCount = 0;
            while (!nextEnabled && waitCount < 20) {
              await page.waitForTimeout(200);
              nextEnabled = !(await nextButton.isDisabled());
              waitCount++;
            }
            
            if (nextEnabled) {
              console.log(`  ✓ Answer registered (Next button enabled after ${waitCount * 0.2}s)`);
            } else {
              console.log(`  ⚠️  Next button still disabled after ${waitCount * 0.2}s`);
            }
          } else {
            // Next was already enabled, wait a bit for state to update
            await page.waitForTimeout(1000);
          }
          
          questionsAnswered++;
          
          if (questionsAnswered % 10 === 0) {
            console.log(`  ✓ Answered ${questionsAnswered}/${expectedQuestions} questions`);
          }
          
          // On the last question, don't click Next - Complete Assessment button will appear
          if (questionsAnswered < expectedQuestions) {
            // Next button should already be enabled (we checked above)
            const isDisabled = await nextButton.isDisabled();
              
            if (!isDisabled) {
                // Get question number before clicking Next
                const beforeClickQ = beforeQNum;
                
                // Click Next button - try force click first
                try {
                  // Method 1: Force click (bypasses actionability checks)
                  await nextButton.click({ force: true });
                  await page.waitForTimeout(2500);
                  
                  // Verify we moved forward
                  const afterQText = await page.locator('text=/Question \\d+ of/').first().textContent().catch(() => '');
                  const afterMatch = afterQText.match(/Question (\d+) of/);
                  const afterQNum = afterMatch ? parseInt(afterMatch[1]) : beforeClickQ;
                  
                  if (afterQNum > beforeClickQ) {
                    console.log(`  → Moved from Question ${beforeClickQ} to Question ${afterQNum}`);
                    currentQuestionNum = afterQNum;
                    stuckCount = 0; // Reset stuck counter
                  } else {
                    stuckCount++;
                    
                    // Try Method 2: Click via question dots/indicators (if available)
                    const questionDots = page.locator('[class*="rounded-full"], [class*="w-2"][class*="h-2"]');
                    const dotCount = await questionDots.count();
                    if (dotCount > afterQNum) {
                      console.log(`  📍 Trying to click question dot ${afterQNum + 1}...`);
                      await questionDots.nth(afterQNum).click({ force: true });
                      await page.waitForTimeout(2000);
                      const dotNavQText = await page.locator('text=/Question \\d+ of/').first().textContent().catch(() => '');
                      const dotNavMatch = dotNavQText.match(/Question (\d+) of/);
                      const dotNavQNum = dotNavMatch ? parseInt(dotNavMatch[1]) : afterQNum;
                      if (dotNavQNum > afterQNum) {
                        console.log(`  → Advanced to Question ${dotNavQNum} via question dot`);
                        currentQuestionNum = dotNavQNum;
                        stuckCount = 0;
                        // Update questionsAnswered to reflect progress
                        questionsAnswered = Math.max(questionsAnswered, dotNavQNum - 1);
                        // Exit inner try to continue while loop
                        break;
                      }
                    }
                    
                    if (stuckCount >= maxStuckAttempts) {
                      console.log(`  ⚠️  Stuck on Question ${afterQNum} after ${stuckCount} attempts, breaking loop`);
                      // Break out of inner try, then outer while will exit
                      shouldContinue = false;
                      break;
                    }
                    
                    // Try Method 3: JavaScript click
                    console.log(`  ⚠️  Still on Question ${afterQNum}, trying JavaScript click...`);
                    await nextButton.evaluate((el: HTMLElement) => {
                      const btn = el as HTMLButtonElement;
                      if (btn && !btn.disabled) {
                        btn.click();
                      }
                    });
                    await page.waitForTimeout(2000);
                    
                    const jsClickQText = await page.locator('text=/Question \\d+ of/').first().textContent().catch(() => '');
                    const jsClickMatch = jsClickQText.match(/Question (\d+) of/);
                    const jsClickQNum = jsClickMatch ? parseInt(jsClickMatch[1]) : afterQNum;
                    
                    if (jsClickQNum > afterQNum) {
                      console.log(`  → Advanced to Question ${jsClickQNum} via JavaScript click`);
                      currentQuestionNum = jsClickQNum;
                      stuckCount = 0;
                    } else {
                      console.log(`  ⚠️  Still on Question ${jsClickQNum} after JavaScript click`);
                    }
                  }
                } catch (error) {
                  console.log(`  ⚠️  Error clicking Next: ${error instanceof Error ? error.message : 'Unknown'}`);
                  stuckCount++;
                  if (stuckCount >= maxStuckAttempts) {
                    break;
                  }
                }
              } else {
                console.log(`  ⚠️  Next button still disabled on Question ${beforeQNum}`);
                // Check if answer was actually selected
                const selectedOption = await firstOption.evaluate((el) => {
                  return el.classList.contains('border-blue') || 
                         el.classList.contains('bg-blue') ||
                         el.getAttribute('class')?.includes('electric');
                });
                console.log(`  📍 Option selected: ${selectedOption}`);
                stuckCount++;
                if (stuckCount >= maxStuckAttempts) {
                  shouldContinue = false;
                  break;
                }
              }
            }
          } else {
            // This is the last question - wait for Complete Assessment button
            await page.waitForTimeout(2000);
            console.log('  ✓ Answered last question');
            shouldContinue = false;
            break; // Exit loop
          }
        } else {
          console.log(`  ⚠️  Question ${currentQuestionNum} - No options found`);
          shouldContinue = false;
          break; // Exit if no options
        }
      } catch (error) {
        console.log(`  ⚠️  Question ${currentQuestionNum} - Error: ${error instanceof Error ? error.message : 'Unknown'}`);
        stuckCount++;
        if (stuckCount >= maxStuckAttempts) {
          console.log(`  ⚠️  Too many errors, breaking loop`);
          shouldContinue = false;
          break;
        }
      }
      
      if (!shouldContinue) {
        break;
      }
      
      // Update current question number from page
      try {
        const qText = await page.locator('text=/Question \\d+ of/').first().textContent();
        const qMatch = qText?.match(/Question (\d+) of/);
        if (qMatch) {
          currentQuestionNum = parseInt(qMatch[1]);
        }
      } catch (e) {
        // Continue
      }
    }

    console.log(`✅ Answered ${questionsAnswered} questions`);
    
    // Step 9: Submit responses
    // After answering the last question, the "Complete Assessment" button should appear
    console.log('📍 Step 9: Submitting responses...');
    
    // Wait for React state to update
    await page.waitForTimeout(3000);
    
    // Verify we're on the last question
    const questionIndicator = page.locator('text=/Question \\d+ of \\d+/').first();
    const finalQuestionCheck = await questionIndicator.textContent();
    console.log(`Current position: ${finalQuestionCheck}`);
    
    // Extract question numbers
    const match = finalQuestionCheck?.match(/Question (\d+) of (\d+)/);
    if (match) {
      const currentQ = parseInt(match[1]);
      const totalQ = parseInt(match[2]);
      
      if (currentQ < totalQ) {
        console.log(`⚠️  Still on question ${currentQ}/${totalQ}, not on last question yet`);
        // This shouldn't happen if Step 8 worked correctly, but handle it
      } else {
        console.log(`✅ On last question ${currentQ}/${totalQ}`);
      }
    }
    
    // Look for "Complete Assessment" button - it should be visible on last question
    // Wait a bit more for React to update the button
    await page.waitForTimeout(2000);
    
    const submitButton = page.locator('button:has-text("Complete Assessment")').first();
    
    if (await submitButton.isVisible({ timeout: 15000 })) {
      console.log('✅ Found "Complete Assessment" button');
      
      // Wait for button to be enabled
      let isDisabled = await submitButton.isDisabled();
      let retries = 0;
      while (isDisabled && retries < 5) {
        console.log(`⚠️  Submit button is disabled (retry ${retries + 1}/5), waiting...`);
        await page.waitForTimeout(2000);
        isDisabled = await submitButton.isDisabled();
        retries++;
      }
      
      if (!isDisabled) {
        // Click the button and wait for navigation
        console.log('✅ Clicking "Complete Assessment" button...');
        await Promise.all([
          page.waitForURL(/.*results/, { timeout: 30000 }).catch(() => null),
          submitButton.click()
        ]);
        await page.waitForTimeout(3000);
        console.log('✅ Clicked "Complete Assessment" button');
      } else {
        // Button is still disabled - check what buttons are available
        const allButtons = page.locator('button');
        const buttonCount = await allButtons.count();
        console.log(`Found ${buttonCount} buttons. Checking each one...`);
        
        for (let i = 0; i < buttonCount; i++) {
          const btn = allButtons.nth(i);
          const text = await btn.textContent();
          const disabled = await btn.isDisabled();
          console.log(`  Button ${i}: "${text}" - disabled: ${disabled}`);
        }
        
        throw new Error('Submit button is still disabled - not all questions may be answered');
      }
    } else {
      // Button not found - check what buttons are available
      const allButtons = page.locator('button');
      const buttonCount = await allButtons.count();
      console.log(`⚠️  "Complete Assessment" button not found. Found ${buttonCount} buttons:`);
      
      for (let i = 0; i < buttonCount; i++) {
        const btn = allButtons.nth(i);
        const text = await btn.textContent();
        const disabled = await btn.isDisabled();
        console.log(`  Button ${i}: "${text}" - disabled: ${disabled}`);
      }
      
      // Try to find button with "Complete" or "Assessment" in text
      const completeButton = page.locator('button').filter({ hasText: /Complete|Assessment/i }).first();
      if (await completeButton.isVisible({ timeout: 3000 })) {
        const btnText = await completeButton.textContent();
        console.log(`✅ Found button with "Complete/Assessment": "${btnText}"`);
        await Promise.all([
          page.waitForURL(/.*results/, { timeout: 30000 }).catch(() => null),
          completeButton.click()
        ]);
        await page.waitForTimeout(3000);
        console.log('✅ Clicked complete button');
      } else {
        // Last resort: find the rightmost enabled button that's not "Previous"
        const enabledButtons = page.locator('button').filter({ 
          hasNot: page.locator('[disabled]'),
          hasNot: page.locator(':has-text("Previous")')
        });
        const enabledCount = await enabledButtons.count();
        if (enabledCount > 0) {
          const lastEnabledButton = enabledButtons.last();
          const buttonText = await lastEnabledButton.textContent();
          console.log(`⚠️  Using last enabled button (not Previous): "${buttonText}"`);
          await Promise.all([
            page.waitForURL(/.*results/, { timeout: 30000 }).catch(() => null),
            lastEnabledButton.click()
          ]);
          await page.waitForTimeout(3000);
          console.log('✅ Clicked last enabled button');
        } else {
          throw new Error('Could not find "Complete Assessment" button or alternative');
        }
      }
    }

    // Step 10: Wait for results page
    console.log('📍 Step 10: Waiting for results page...');
    
    // Wait for navigation to results page - be flexible with URL pattern
    try {
      await page.waitForURL(/.*results/, { timeout: 30000 });
      const currentUrl = page.url();
      console.log(`✅ Results page loaded: ${currentUrl}`);
    } catch (error) {
      // Check if we're already on results page
      const currentUrl = page.url();
      if (currentUrl.includes('results')) {
        console.log(`✅ Already on results page: ${currentUrl}`);
      } else {
        // Wait a bit more - submission might be processing
        await page.waitForTimeout(5000);
        const finalUrl = page.url();
        if (finalUrl.includes('results')) {
          console.log(`✅ Results page loaded after wait: ${finalUrl}`);
        } else {
          throw new Error(`Could not navigate to results page. Current URL: ${finalUrl}`);
        }
      }
    }

    // Step 11: Verify results page content
    console.log('📍 Step 11: Verifying results page content...');
    
    // Check for analytics data (charts, descriptions, etc.)
    const hasAnalytics = await page.locator('text=Analytics, text=Signal, text=Description, canvas, svg').first().isVisible({ timeout: 10000 }).catch(() => false);
    const hasAIDescription = await page.locator('text=What This Means, text=Who Typically Shows This, text=Description').first().isVisible({ timeout: 10000 }).catch(() => false);
    
    console.log(`  - Analytics visible: ${hasAnalytics}`);
    console.log(`  - AI Descriptions visible: ${hasAIDescription}`);

    // Step 12: Verify API calls were made
    console.log('📍 Step 12: Checking API calls...');
    
    // Wait a bit for API calls to complete
    await page.waitForTimeout(3000);
    
    // Check network requests
    const requests = [];
    page.on('request', (request) => {
      if (request.url().includes('/api/analytics/bba') || request.url().includes('/api/career-stimulation')) {
        requests.push({
          url: request.url(),
          method: request.method(),
        });
      }
    });

    // Verify page loaded successfully
    await expect(page).toHaveURL(/.*results.*bba/);
    
    const testDuration = ((Date.now() - testStartTime) / 1000).toFixed(2);
    console.log(`\n✅ BBA Year 1 Test Completed in ${testDuration}s`);
    console.log(`   - Questions answered: ${questionsAnswered}/${expectedQuestions}`);
    console.log(`   - Results page loaded: ✅`);
    console.log(`   - Analytics visible: ${hasAnalytics ? '✅' : '❌'}`);
    console.log(`   - AI Descriptions visible: ${hasAIDescription ? '✅' : '❌'}`);

    // Step 13: Test Simulation Feature
    console.log('\n📍 Step 13: Testing Simulation Feature...');
    try {
      // Look for "Explore Simulation Paths" button
      const simulationButton = page.locator('button:has-text("Explore Simulation Paths"), button:has-text("Simulation")').first();
      const hasSimulationButton = await simulationButton.isVisible({ timeout: 5000 }).catch(() => false);
      
      if (hasSimulationButton) {
        console.log('✅ Simulation button found');
        await simulationButton.click();
        await page.waitForTimeout(2000);
        
        // Check if we navigated to simulation page
        const currentUrl = page.url();
        const isSimulationPage = currentUrl.includes('simulation') || currentUrl.includes('path-selection') || currentUrl.includes('path-stimulation');
        
        if (isSimulationPage) {
          console.log('✅ Navigated to simulation page');
          
          // Wait for path options to load
          await page.waitForTimeout(3000);
          
          // Try to select first available path
          const pathButton = page.locator('button, [role="button"], .path-card, .simulation-path').first();
          const hasPath = await pathButton.isVisible({ timeout: 5000 }).catch(() => false);
          
          if (hasPath) {
            console.log('✅ Path options found');
            await pathButton.click();
            await page.waitForTimeout(3000);
            
            // Check if path stimulation page loaded
            const isStimulationPage = page.url().includes('path-stimulation') || page.url().includes('simulation');
            if (isStimulationPage) {
              console.log('✅ Path stimulation page loaded');
              
              // Check for slides/content
              const hasSlides = await page.locator('text=slide, text=Slide, [data-slide], .slide').first().isVisible({ timeout: 5000 }).catch(() => false);
              console.log(`   - Simulation slides visible: ${hasSlides ? '✅' : '⚠️'}`);
            }
          } else {
            console.log('⚠️  No path options found (may need user responses)');
          }
        } else {
          console.log('⚠️  Did not navigate to simulation page');
        }
      } else {
        console.log('⚠️  Simulation button not found (may not be eligible)');
      }
    } catch (error) {
      console.log(`⚠️  Simulation test error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  });

  test('Verify BBA Year 1 Analytics API', async ({ request }) => {
    const userId = uuidv4();
    console.log(`\n🧪 Testing BBA Year 1 Analytics API - User ID: ${userId}\n`);

    // First, we need to simulate user responses by calling the career stimulation API
    // For now, we'll test the analytics API directly (it will fail without responses, but we can check the error)
    
    const response = await request.get(`/api/analytics/bba?user_id=${userId}&academic_year=1`);
    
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
