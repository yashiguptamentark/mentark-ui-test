/**
 * Trigger Vercel Deployment via API
 * 
 * This script triggers a new deployment on Vercel using the Vercel API.
 * Uses the redeploy endpoint which is simpler for Git-connected projects.
 */

const https = require('https');

// Vercel credentials
const VERCEL_TOKEN = process.env.VERCEL_TOKEN || 'AQZTrLr3ptbwoBgu3nR5AQFO';
const PROJECT_ID = process.env.VERCEL_PROJECT_ID || 'prj_FDhsJCxqOZ3SHEk2qmqWy7Ll8Jfm';
const PROJECT_NAME = process.env.VERCEL_PROJECT_NAME || 'mentarkanlytics-i8hu';
const TEAM_ID = process.env.VERCEL_TEAM_ID || 'team_aYpuVfq6VCOnKp6upi4XdwCA';

if (!VERCEL_TOKEN) {
  console.error('❌ Error: VERCEL_TOKEN is required');
  process.exit(1);
}

console.log('🚀 Triggering Vercel deployment...');
console.log(`   Project: ${PROJECT_NAME} (${PROJECT_ID})`);

// First, get the latest production deployment to redeploy
const getLatestDeploymentOptions = {
  hostname: 'api.vercel.com',
  port: 443,
  path: `/v6/deployments?projectId=${PROJECT_ID}&target=production&limit=1&teamId=${TEAM_ID}`,
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${VERCEL_TOKEN}`,
  },
};

console.log('📡 Fetching latest production deployment...');

const getReq = https.request(getLatestDeploymentOptions, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200) {
      const deployments = JSON.parse(data);
      if (deployments.deployments && deployments.deployments.length > 0) {
        const latestDeployment = deployments.deployments[0];
        console.log(`   Found deployment: ${latestDeployment.uid}`);
        console.log(`   Redeploying...`);
        
        // Redeploy the latest deployment
        const redeployOptions = {
          hostname: 'api.vercel.com',
          port: 443,
          path: `/v13/deployments/${latestDeployment.uid}/redeploy?teamId=${TEAM_ID}`,
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${VERCEL_TOKEN}`,
            'Content-Type': 'application/json',
          },
        };

        const redeployReq = https.request(redeployOptions, (redeployRes) => {
          let redeployData = '';

          redeployRes.on('data', (chunk) => {
            redeployData += chunk;
          });

          redeployRes.on('end', () => {
            if (redeployRes.statusCode === 200 || redeployRes.statusCode === 201) {
              const response = JSON.parse(redeployData);
              console.log('\n✅ Deployment triggered successfully!');
              console.log(`   Deployment ID: ${response.uid || response.id}`);
              console.log(`   URL: https://vercel.com/${PROJECT_NAME}/deployments/${response.uid || response.id}`);
              if (response.url) {
                console.log(`   Preview: https://${response.url}`);
              }
              console.log(`   Status: Building...`);
            } else {
              console.error(`\n❌ Error: Redeploy failed (${redeployRes.statusCode})`);
              console.error('Response:', redeployData);
              process.exit(1);
            }
          });
        });

        redeployReq.on('error', (error) => {
          console.error('\n❌ Request error:', error.message);
          process.exit(1);
        });

        redeployReq.end();
      } else {
        console.error('❌ No production deployments found');
        process.exit(1);
      }
    } else {
      console.error(`\n❌ Error: Failed to fetch deployments (${res.statusCode})`);
      console.error('Response:', data);
      process.exit(1);
    }
  });
});

getReq.on('error', (error) => {
  console.error('\n❌ Request error:', error.message);
  process.exit(1);
});

getReq.end();
