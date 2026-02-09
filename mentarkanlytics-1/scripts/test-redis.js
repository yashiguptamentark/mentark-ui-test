const { createClient } = require('redis');
require('dotenv').config({ path: '.env.local' });

async function testRedis() {
  try {
    console.log('🔌 Connecting to Redis...');
    console.log('Host:', process.env.REDIS_HOST);
    console.log('Port:', process.env.REDIS_PORT);
    
    const client = createClient({
      url: process.env.REDIS_URL,
    });

    client.on('error', (err) => {
      console.error('❌ Redis Client Error:', err);
      process.exit(1);
    });

    await client.connect();
    console.log('✅ Connected to Redis successfully!');

    // Test PING
    const pong = await client.ping();
    console.log('📡 PING response:', pong);

    // Test SET/GET
    await client.set('test:connection', 'Redis is working!');
    const value = await client.get('test:connection');
    console.log('💾 Test value:', value);

    // Clean up
    await client.del('test:connection');
    console.log('🧹 Test key cleaned up');

    await client.quit();
    console.log('✅ Redis connection test completed successfully!');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testRedis();
