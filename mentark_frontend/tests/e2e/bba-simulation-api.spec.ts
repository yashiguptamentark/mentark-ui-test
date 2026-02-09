import { test, expect } from '@playwright/test';
import { v4 as uuidv4 } from 'uuid';

/**
 * BBA Simulation API Tests
 * 
 * Tests the simulation API endpoints for all BBA years:
 * - /api/career-stimulation/bba-y1
 * - /api/career-stimulation/bba-y2
 * - /api/career-stimulation/bba-y3
 */

test.describe('BBA Simulation API Tests', () => {
  test('BBA Year 1 Simulation API - Should require user_id', async ({ request }) => {
    console.log('\n🧪 Testing BBA Year 1 Simulation API...');
    
    const response = await request.get('/api/career-stimulation/bba-y1');
    const data = await response.json();
    
    expect(response.status()).toBe(400);
    expect(data.error).toContain('user_id');
    console.log('✅ Correctly requires user_id');
  });

  test('BBA Year 1 Simulation API - Should validate UUID format', async ({ request }) => {
    console.log('\n🧪 Testing BBA Year 1 Simulation API UUID validation...');
    
    const response = await request.get('/api/career-stimulation/bba-y1?user_id=invalid-uuid');
    const data = await response.json();
    
    expect(response.status()).toBe(400);
    expect(data.error).toContain('UUID');
    console.log('✅ Correctly validates UUID format');
  });

  test('BBA Year 1 Simulation API - Should return error if no responses', async ({ request }) => {
    console.log('\n🧪 Testing BBA Year 1 Simulation API with no responses...');
    
    const userId = uuidv4();
    const response = await request.get(`/api/career-stimulation/bba-y1?user_id=${userId}`);
    const data = await response.json();
    
    // Should return 400 or 404 if no responses found
    expect([400, 404]).toContain(response.status());
    expect(data.error).toBeDefined();
    console.log(`✅ Correctly handles missing responses (status: ${response.status()})`);
  });

  test('BBA Year 2 Simulation API - Should require user_id', async ({ request }) => {
    console.log('\n🧪 Testing BBA Year 2 Simulation API...');
    
    const response = await request.get('/api/career-stimulation/bba-y2');
    const data = await response.json();
    
    expect(response.status()).toBe(400);
    expect(data.error).toContain('user_id');
    console.log('✅ Correctly requires user_id');
  });

  test('BBA Year 3 Simulation API - Should require user_id', async ({ request }) => {
    console.log('\n🧪 Testing BBA Year 3 Simulation API...');
    
    const response = await request.get('/api/career-stimulation/bba-y3');
    const data = await response.json();
    
    expect(response.status()).toBe(400);
    expect(data.error).toContain('user_id');
    console.log('✅ Correctly requires user_id');
  });

  test('BBA Simulation API - All endpoints accessible', async ({ request }) => {
    console.log('\n🧪 Testing BBA Simulation API endpoints accessibility...');
    
    const endpoints = [
      '/api/career-stimulation/bba-y1',
      '/api/career-stimulation/bba-y2',
      '/api/career-stimulation/bba-y3',
    ];

    for (const endpoint of endpoints) {
      const response = await request.get(endpoint);
      // Should not be 500 (server error) or 404 (not found)
      expect([400, 401, 403]).toContain(response.status());
      console.log(`✅ ${endpoint} is accessible (status: ${response.status()})`);
    }
  });
});
