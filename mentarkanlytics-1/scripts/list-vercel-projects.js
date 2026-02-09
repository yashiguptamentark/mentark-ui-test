/**
 * List Vercel Projects
 */

const https = require('https');

const VERCEL_TOKEN = process.env.VERCEL_TOKEN || 'AQZTrLr3ptbwoBgu3nR5AQFO';
const TEAM_ID = process.env.VERCEL_TEAM_ID || 'team_aYpuVfq6VCOnKp6upi4XdwCA';

const options = {
  hostname: 'api.vercel.com',
  port: 443,
  path: TEAM_ID ? `/v9/projects?teamId=${TEAM_ID}` : '/v9/projects',
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${VERCEL_TOKEN}`,
  },
};

const req = https.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200) {
      const projects = JSON.parse(data);
      console.log('📋 Available Projects:');
      projects.projects.forEach(p => {
        console.log(`   - ${p.name} (${p.id})`);
      });
    } else {
      console.error(`Error: ${res.statusCode}`);
      console.error('Response:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('Request error:', error.message);
});

req.end();
