import { getRedisClient } from '@/lib/redis/client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const client = await getRedisClient();
    
    // Test PING
    const pong = await client.ping();
    
    // Test SET/GET
    const testKey = 'test:connection';
    const testValue = `Redis is working! Tested at ${new Date().toISOString()}`;
    await client.set(testKey, testValue);
    const retrievedValue = await client.get(testKey);
    
    // Clean up
    await client.del(testKey);
    
    return NextResponse.json({ 
      success: true, 
      ping: pong,
      testValue: retrievedValue,
      message: 'Redis connection is working perfectly!'
    });
  } catch (error) {
    console.error('Redis test error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error instanceof Error ? error.message : String(error) 
    }, { status: 500 });
  }
}
