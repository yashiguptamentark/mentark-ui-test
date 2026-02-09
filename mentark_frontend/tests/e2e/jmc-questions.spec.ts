import { test, expect } from '@playwright/test';

/**
 * JMC Career Stimulation Questions API Tests
 *
 * Validates that the questions API returns the expected data for JMC,
 * especially Year 3 which previously had issues due to a year filter bug.
 */

test.describe('JMC Career Stimulation Questions API', () => {
  test('should return questions for JMC Year 3 with non-zero academic count', async ({ request }) => {
    console.log('\n🧪 Testing JMC Year 3 questions API...');

    const response = await request.get(
      '/api/career-stimulation/questions?branch=JMC&year=3'
    );

    expect(response.status(), 'API should respond successfully for JMC Y3').toBe(200);

    const data = await response.json();

    expect(data.success, 'Response should have success=true').toBe(true);
    expect(data.questions, 'Questions array should be present').toBeDefined();
    expect(Array.isArray(data.questions), 'Questions should be an array').toBe(true);

    // Verify counts block exists
    expect(data.counts, 'counts block should be present').toBeDefined();
    expect(typeof data.counts.academic, 'counts.academic should be a number').toBe('number');

    // There was a previous bug where JMC Year 3 returned 0 questions;
    // this assertion makes sure we at least get some academic questions back.
    expect(
      data.counts.academic,
      'JMC Year 3 should have at least some academic questions (expected ~50)'
    ).toBeGreaterThan(0);

    console.log(
      `✅ JMC Y3 questions loaded successfully. Academic count: ${data.counts.academic}, total: ${data.counts.total}`
    );
  });
});

